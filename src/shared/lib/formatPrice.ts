const formatter = new Intl.NumberFormat('ru-RU');

export function formatPrice(value: number): string {
  return formatter.format(value);
}
