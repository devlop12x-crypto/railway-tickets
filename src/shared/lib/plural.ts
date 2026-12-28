const rules = new Intl.PluralRules('ru-RU');

export function plural(count: number, [one, few, many]: readonly [string, string, string]) {
  const rule = rules.select(count);
  if (rule === 'one') return one;
  if (rule === 'few') return few;
  return many;
}
