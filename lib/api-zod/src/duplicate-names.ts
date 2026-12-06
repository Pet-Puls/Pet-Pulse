export function normalizeDuplicateName(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300\u0301\u0302\u0308]/g, "")
    .normalize("NFC");
}
