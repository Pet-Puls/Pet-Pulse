import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  profiles: new Map<string, Record<string, unknown>>(),
  clerkUsers: new Map<string, Record<string, unknown>>(),
  pets: [] as Array<Record<string, unknown>>,
  getUser: vi.fn(async (userId: string) => mocks.clerkUsers.get(userId) ?? {}),
  tables: {
    userProfiles: { clerkUserId: { name: "clerkUserId" } },
    pets: {
      id: { name: "id" },
      ownerId: { name: "ownerId" },
      createdAt: { name: "createdAt" },
      qrToken: { name: "qrToken" },
    },
    lostPetReports: {
      id: { name: "id" },
      petId: { name: "petId" },
      previousPetStatus: { name: "previousPetStatus" },
      expiresAt: { name: "expiresAt" },
      status: { name: "status" },
    },
  },
}));

vi.mock("@clerk/express", () => ({
  clerkClient: { users: { getUser: mocks.getUser } },
  getAuth: (request: { get: (name: string) => string | undefined }) => ({
    userId: request.get("x-test-clerk-user") ?? null,
  }),
}));

vi.mock("drizzle-orm", () => ({
  and: (...conditions: unknown[]) => conditions,
  asc: (column: unknown) => ({ column, direction: "asc" }),
  eq: (column: unknown, value: string) => ({ column, value }),
  gt: (column: unknown, value: Date) => ({ column, value }),
  lte: (column: unknown, value: Date) => ({ column, value }),
  sql: () => ({}),
}));

vi.mock("@workspace/db", () => ({
  db: {
    insert: (table: unknown) => ({
      values: (values: Record<string, unknown>) => ({
        returning: async () => {
          if (table !== mocks.tables.pets) throw new Error("Unexpected insert.");
          const pet = {
            id: "550e8400-e29b-41d4-a716-446655440000",
            ...values,
            photoPath: null,
            qrToken: null,
            status: "home",
            createdAt: new Date("2026-01-01T00:00:00.000Z"),
            updatedAt: new Date("2026-01-01T00:00:00.000Z"),
          };
          mocks.pets.push(pet);
          return [pet];
        },
        onConflictDoNothing: async () => {
          if (table !== mocks.tables.userProfiles || typeof values.clerkUserId !== "string") {
            throw new Error("Unexpected profile insert.");
          }
          if (!mocks.profiles.has(values.clerkUserId)) {
            mocks.profiles.set(values.clerkUserId, {
              id: `${values.clerkUserId}-profile`,
              ...values,
            });
          }
        },
      }),
    }),
    select: () => ({
      from: (table: unknown) => ({
        where: (condition: { column: { name: string }; value: string } | Array<{ column: { name: string }; value: string }>) => {
          if (table === mocks.tables.lostPetReports) {
            return Promise.resolve([]);
          }
          const matchingRows = () => {
            if (Array.isArray(condition)) {
              return mocks.pets.filter(pet => condition.every(item => pet[item.column.name] === item.value));
            }
            if (condition.column.name === "clerkUserId") {
              const profile = mocks.profiles.get(condition.value);
              return profile ? [profile] : [];
            }
            if (condition.column.name === "ownerId") {
              return mocks.pets.filter(pet => pet.ownerId === condition.value);
            }
            return [];
          };
          return Object.assign(Promise.resolve(matchingRows()), {
            limit: async () => matchingRows().slice(0, 1),
            orderBy: async () => matchingRows(),
          });
        },
      }),
    }),
    update: (table: unknown) => ({
      set: (values: Record<string, unknown>) => ({
        where: (conditions: Array<{ column: { name: string }; value: string }>) => ({
          returning: async () => {
            if (table !== mocks.tables.pets) throw new Error("Unexpected update.");
            const pet = mocks.pets.find(item => conditions.every(condition => item[condition.column.name] === condition.value));
            if (!pet) return [];
            Object.assign(pet, values);
            return [pet];
          },
        }),
      }),
    }),
  },
  lostPetReportsTable: mocks.tables.lostPetReports,
  petsTable: mocks.tables.pets,
  providerProfilesTable: {},
  userProfilesTable: mocks.tables.userProfiles,
}));

vi.mock("../src/lib/petPhotoStorage", () => ({
  deletePetPhoto: vi.fn(),
  getPetPhotoMaxBytes: () => 5 * 1024 * 1024,
  getPetPhotoUrl: vi.fn(),
  uploadPetPhoto: vi.fn(),
}));

import express from "express";
import { normalizeDuplicateName } from "@workspace/api-zod";
import { createOrSyncProfile, loadClerkIdentity, requireAuth, requireRole } from "../src/middlewares/auth";
import meRouter from "../src/routes/me";
import petsRouter from "../src/routes/pets";

const app = express();
app.use(express.json());
app.use("/api", meRouter);
app.use("/api", petsRouter);
app.get(
  "/owner",
  requireAuth,
  requireRole("owner"),
  (request, response) => response.json({
    role: request.petPulseRole,
    profileId: request.petPulseProfile?.id,
  }),
);
app.get(
  "/admin",
  requireAuth,
  requireRole("admin"),
  (request, response) => response.json({
    role: request.petPulseRole,
    profileId: request.petPulseProfile?.id,
  }),
);

let server: ReturnType<typeof app.listen>;
let baseUrl: string;

beforeEach(async () => {
  mocks.profiles.clear();
  mocks.clerkUsers.clear();
  mocks.pets.length = 0;
  mocks.getUser.mockClear();
  delete process.env.PETPULSE_ADMIN_EMAILS;
  server = app.listen(0);
  await new Promise<void>((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });
  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Test server did not bind to a TCP port.");
  }
  baseUrl = `http://127.0.0.1:${address.port}`;
});

afterEach(async () => {
  delete process.env.PETPULSE_ADMIN_EMAILS;
  await new Promise<void>((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  });
});

function addProfile(
  userId: string,
  role: "owner" | "provider" | "admin",
  onboardingCompleted = true,
) {
  const profile = {
    id: `${userId}-profile`,
    clerkUserId: userId,
    role,
    onboardingCompleted,
  };
  mocks.profiles.set(userId, profile);
  return profile;
}

describe("API authorization middleware", () => {
  it("normalizes accent variants without merging ñ and n", () => {
    expect(normalizeDuplicateName("  CLÍNICA   BÉLEN ")).toBe(normalizeDuplicateName("clinica belen"));
    expect(normalizeDuplicateName("nin\u0303o")).toBe(normalizeDuplicateName("NIÑO"));
    expect(normalizeDuplicateName("niño")).not.toBe(normalizeDuplicateName("nino"));
  });

  it("rejects an onboarding name made only of whitespace", async () => {
    const response = await fetch(`${baseUrl}/api/me/onboarding`, {
      method: "PUT",
      headers: { "content-type": "application/json", "x-test-clerk-user": "owner-user" },
      body: JSON.stringify({ displayName: " \t ", requestedRole: "owner" }),
    });

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "El nombre es obligatorio." });
    expect(mocks.getUser).not.toHaveBeenCalled();
  });

  it.each([
    ["POST", "/api/pets", { name: "   ", species: "Perro" }],
    ["POST", "/api/pets", { name: "Luna", species: " \t " }],
    ["PATCH", "/api/pets/550e8400-e29b-41d4-a716-446655440000", { name: "   " }],
    ["PATCH", "/api/pets/550e8400-e29b-41d4-a716-446655440000", { species: " \t " }],
  ])("rejects whitespace-only required pet fields in %s", async (method, path, body) => {
    addProfile("owner-user", "owner");
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: { "content-type": "application/json", "x-test-clerk-user": "owner-user" },
      body: JSON.stringify(body),
    });

    expect(response.status).toBe(400);
    expect(mocks.pets).toEqual([]);
  });

  it.each([{}, { unexpectedField: "ignored" }])("rejects pet updates without supported fields", async body => {
    addProfile("owner-user", "owner");
    const response = await fetch(`${baseUrl}/api/pets/550e8400-e29b-41d4-a716-446655440000`, {
      method: "PATCH",
      headers: { "content-type": "application/json", "x-test-clerk-user": "owner-user" },
      body: JSON.stringify(body),
    });

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "Indica al menos un campo para actualizar." });
  });

  it("accepts and trims valid pet names and species", async () => {
    addProfile("owner-user", "owner");
    const response = await fetch(`${baseUrl}/api/pets`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-test-clerk-user": "owner-user" },
      body: JSON.stringify({ name: "  Ñandú  ", species: "  Ave  " }),
    });
    expect(response.status, await response.clone().text()).toBe(201);
    expect(await response.json()).toMatchObject({ name: "Ñandú", species: "Ave" });
    expect(mocks.pets[0]).toMatchObject({ name: "Ñandú", species: "Ave" });
  });

  it("blocks accent and spacing variants for the same owner but keeps ñ distinct", async () => {
    const owner = addProfile("owner-user", "owner");
    mocks.pets.push({ id: "original", ownerId: owner.id, name: "Pequeña  Lú", species: "Gato" });
    const create = (name: string, species = "Gato") => fetch(`${baseUrl}/api/pets`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-test-clerk-user": "owner-user" },
      body: JSON.stringify({ name, species }),
    });

    expect((await create(" pequena lu ")).status).toBe(201);
    expect((await create(" PEQUEÑA lu ")).status).toBe(409);
    expect((await create("pequeña lu", "Perro")).status).toBe(201);
  });

  it("blocks editing a pet to an accent-insensitive duplicate", async () => {
    const owner = addProfile("owner-user", "owner");
    const id = "550e8400-e29b-41d4-a716-446655440000";
    mocks.pets.push(
      { id, ownerId: owner.id, name: "Sol", species: "Gato" },
      { id: "another", ownerId: owner.id, name: "Lú", species: "Gato" },
    );
    const response = await fetch(`${baseUrl}/api/pets/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json", "x-test-clerk-user": "owner-user" },
      body: JSON.stringify({ name: "Lu" }),
    });
    expect(response.status).toBe(409);
    expect(mocks.pets[0].name).toBe("Sol");
  });

  it.each([
    { species: "Perro", age: "joven" },
    { species: "Perro", age: "-1 años" },
    { species: "Perro", age: "1.5 años" },
    { species: "Perro", age: "9007199254740992 años" },
    { species: "Especie inventada", age: "3 meses" },
  ])("rejects invalid new pet species and ages", async fields => {
    addProfile("owner-user", "owner");
    const response = await fetch(`${baseUrl}/api/pets`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-test-clerk-user": "owner-user" },
      body: JSON.stringify({ name: "Luna", ...fields }),
    });
    expect(response.status).toBe(400);
    expect(mocks.pets).toHaveLength(0);
  });

  it.each(["3 meses", "0 años", "1 año", null])("accepts an optional valid age: %s", async age => {
    addProfile("owner-user", "owner");
    const response = await fetch(`${baseUrl}/api/pets`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-test-clerk-user": "owner-user" },
      body: JSON.stringify({ name: "Luna", species: "Gato", age }),
    });
    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({ species: "Gato", age });
  });

  it("preserves unchanged legacy fields while rejecting new invalid values", async () => {
    const profile = addProfile("owner-user", "owner");
    const id = "550e8400-e29b-41d4-a716-446655440000";
    mocks.pets.push({
      id, ownerId: profile.id, name: "Luna", species: "Cobaya", age: "joven",
      breed: null, emergencyContact: null, photoPath: null, qrToken: null,
      shareEmergencyContact: false, status: "home",
      createdAt: new Date("2026-01-01T00:00:00.000Z"), updatedAt: new Date("2026-01-01T00:00:00.000Z"),
    });
    const update = (body: object) => fetch(`${baseUrl}/api/pets/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json", "x-test-clerk-user": "owner-user" },
      body: JSON.stringify(body),
    });

    const unchanged = await update({ species: "Cobaya", age: "joven" });
    expect(unchanged.status).toBe(200);
    const edited = await update({ name: "Luna QA", species: "Cobaya", age: "joven" });
    expect(edited.status).toBe(200);
    expect(await edited.json()).toMatchObject({ name: "Luna QA", species: "Cobaya", age: "joven" });
    expect((await update({ age: "muy joven" })).status).toBe(400);
    expect((await update({ species: "Otra inventada" })).status).toBe(400);
    addProfile("other-owner", "owner");
    const otherResponse = await fetch(`${baseUrl}/api/pets/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json", "x-test-clerk-user": "other-owner" },
      body: JSON.stringify({ age: "joven" }),
    });
    expect(otherResponse.status).toBe(404);
    const corrected = await update({ species: "Otro", age: "1 año" });
    expect(corrected.status).toBe(200);
    expect(await corrected.json()).toMatchObject({ species: "Otro", age: "1 año" });
  });

  it("rejects requests without an authenticated identity", async () => {
    const response = await fetch(`${baseUrl}/owner`);

    expect(response.status).toBe(401);
    expect(await response.json()).toEqual({ error: "Se requiere iniciar sesión." });
    expect(mocks.profiles.size).toBe(0);
  });

  it("rejects users who have not completed onboarding", async () => {
    addProfile("owner-unonboarded", "owner", false);
    const response = await fetch(`${baseUrl}/owner`, {
      headers: { "x-test-clerk-user": "owner-unonboarded" },
    });

    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({
      error: "Completa la configuración de tu cuenta.",
    });
  });

  describe("identity recovery with a simulated Clerk user", () => {
    const email = "owner@example.test";

    function addClerkUser(userId: string) {
      mocks.clerkUsers.set(userId, {
        firstName: "QA",
        primaryEmailAddress: { emailAddress: email, verification: { status: "verified" } },
      });
    }

    it("reuses the existing profile when the Clerk ID is unchanged", async () => {
      const existing = addProfile("original-id", "owner");
      Object.assign(existing, { email, emailVerified: true });
      addClerkUser("original-id");
      const identity = await loadClerkIdentity("original-id");
      if (!identity) throw new Error("Missing simulated identity.");

      const profile = await createOrSyncProfile(identity);

      expect(profile.id).toBe(existing.id);
      expect(mocks.profiles.size).toBe(1);
    });

    it("does not link a new Clerk ID to an existing profile merely by email", async () => {
      const existing = addProfile("original-id", "owner");
      Object.assign(existing, { email, emailVerified: true });
      mocks.pets.push({ id: "original-pet", ownerId: existing.id });
      addClerkUser("replacement-id");
      const identity = await loadClerkIdentity("replacement-id");
      if (!identity) throw new Error("Missing simulated identity.");

      const profile = await createOrSyncProfile(identity);

      expect(profile.id).not.toBe(existing.id);
      expect(profile.onboardingCompleted).toBe(false);
      expect(mocks.profiles.get("original-id")).toBe(existing);
      expect(mocks.profiles.size).toBe(2);
      const response = await fetch(`${baseUrl}/api/pets`, {
        headers: { "x-test-clerk-user": "replacement-id" },
      });
      expect(response.status).toBe(403);

      const newProfile = mocks.profiles.get("replacement-id");
      if (!newProfile) throw new Error("Missing simulated replacement profile.");
      newProfile.onboardingCompleted = true;
      const afterOnboarding = await fetch(`${baseUrl}/api/pets`, {
        headers: { "x-test-clerk-user": "replacement-id" },
      });
      expect(afterOnboarding.status).toBe(200);
      expect(await afterOnboarding.json()).toEqual([]);
    });
  });

  it("denies a provider from owner-only routes", async () => {
    addProfile("provider-user", "provider");
    const response = await fetch(`${baseUrl}/owner`, {
      headers: { "x-test-clerk-user": "provider-user" },
    });

    expect(response.status).toBe(403);
    expect(await response.json()).toEqual({
      error: "Tu cuenta no tiene permiso para esta acción.",
    });
  });

  it("allows an onboarded owner and attaches the resolved profile to the request", async () => {
    const profile = addProfile("owner-user", "owner");
    const response = await fetch(`${baseUrl}/owner`, {
      headers: { "x-test-clerk-user": "owner-user" },
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      role: "owner",
      profileId: profile.id,
    });
  });

  it("lists only pets belonging to the authenticated owner", async () => {
    const owner = addProfile("owner-user", "owner");
    const otherOwner = addProfile("other-owner", "owner");
    const createdAt = new Date("2026-01-01T00:00:00.000Z");
    mocks.pets.push(
      {
        id: "550e8400-e29b-41d4-a716-446655440001",
        ownerId: owner.id,
        name: "Luna",
        species: "Perro",
        breed: null,
        age: null,
        emergencyContact: null,
        photoPath: null,
        qrToken: null,
        shareEmergencyContact: false,
        status: "home",
        createdAt,
        updatedAt: createdAt,
      },
      {
        id: "550e8400-e29b-41d4-a716-446655440002",
        ownerId: otherOwner.id,
        name: "Toby",
        species: "Gato",
        breed: null,
        age: null,
        emergencyContact: null,
        photoPath: null,
        qrToken: null,
        shareEmergencyContact: false,
        status: "home",
        createdAt,
        updatedAt: createdAt,
      },
    );

    const response = await fetch(`${baseUrl}/api/pets`, {
      headers: { "x-test-clerk-user": "owner-user" },
    });

    expect(response.status).toBe(200);
    const pets = await response.json() as Array<{ name: string }>;
    expect(pets.map(pet => pet.name)).toEqual(["Luna"]);
  });

  it("does not grant configured-admin access to an unverified email", async () => {
    addProfile("candidate-admin", "owner");
    process.env.PETPULSE_ADMIN_EMAILS = "admin@example.com";
    mocks.clerkUsers.set("candidate-admin", {
      primaryEmailAddress: {
        emailAddress: "ADMIN@example.com",
        verification: { status: "unverified" },
      },
    });

    const response = await fetch(`${baseUrl}/admin`, {
      headers: { "x-test-clerk-user": "candidate-admin" },
    });

    expect(response.status).toBe(403);
    expect(mocks.getUser).toHaveBeenCalledWith("candidate-admin");
  });

  it("grants configured-admin access only for a verified matching email", async () => {
    const profile = addProfile("candidate-admin", "owner");
    process.env.PETPULSE_ADMIN_EMAILS = "admin@example.com";
    mocks.clerkUsers.set("candidate-admin", {
      primaryEmailAddress: {
        emailAddress: "ADMIN@example.com",
        verification: { status: "verified" },
      },
    });

    const response = await fetch(`${baseUrl}/admin`, {
      headers: { "x-test-clerk-user": "candidate-admin" },
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      role: "admin",
      profileId: profile.id,
    });
  });
});
