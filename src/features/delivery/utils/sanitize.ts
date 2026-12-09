export function sanitizeTextInput(raw: string, maxLength = 180): string {
  return raw
    .replace(/[\u0000-\u001F\u007F<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeCepInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 13);
}

export function sanitizeCurrencyInput(raw: string): string {
  return raw.replace(/[^\d.,]/g, '').slice(0, 12);
}
