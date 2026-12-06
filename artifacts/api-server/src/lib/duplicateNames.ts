export function normalizeDuplicateName(value: string): string {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase("es");
}
