export interface FieldError {
  message: string;
  example?: string;
}

const NAME = /^[А-ЯЁа-яё]+(?:[ -][А-ЯЁа-яё]+)*$/;

export function checkName(
  value: string,
  [name, accusative]: readonly [string, string],
  example: string,
): FieldError | undefined {
  const text = value.trim();
  if (!text) return { message: `Укажите ${accusative}` };
  if (!NAME.test(text)) return { message: `${name} — только русские буквы`, example };
  return undefined;
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function maskPhone(text: string): string {
  const raw = text.trim();
  if (!raw) return '';

  let digits = raw.replace(/\D/g, '');
  if (raw.startsWith('+')) digits = digits.replace(/^7/, '');
  else if (/^[78]/.test(digits)) digits = digits.slice(1);
  digits = digits.slice(0, 10);

  if (!digits) return raw.startsWith('+7') && raw.length <= 2 ? '' : '+7 ';

  const groups = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8)];
  return `+7 ${groups.filter(Boolean).join(' ')}`;
}

export function isPhone(value: string): boolean {
  return /^\+7 \d{3} \d{3} \d{2} \d{2}$/.test(value);
}
