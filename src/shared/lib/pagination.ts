export type PageItem = number | 'gap';

export function paginationRange(current: number, total: number, siblings = 1): PageItem[] {
  if (total <= 5 + siblings * 2) {
    const pages: PageItem[] = [];
    for (let page = 1; page <= total; page += 1) pages.push(page);
    return pages;
  }

  const start = Math.max(2, current - siblings);
  const end = Math.min(total - 1, current + siblings);
  const items: PageItem[] = [1];

  if (start > 2) items.push('gap');
  for (let page = start; page <= end; page += 1) items.push(page);
  if (end < total - 1) items.push('gap');
  items.push(total);

  return items;
}
