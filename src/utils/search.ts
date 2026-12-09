import type { ContentItem, ContentType } from '../types';

export function normalizeSearch(value: string) {
  return value.toLocaleLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}

export function searchContent(items: ContentItem[], query: string, type?: ContentType | 'all') {
  const terms = normalizeSearch(query).split(' ').filter(Boolean);
  if (!terms.length) return type && type !== 'all' ? items.filter(item => item.type === type) : items;
  return items.filter(item => {
    if (type && type !== 'all' && item.type !== type) return false;
    const haystack = normalizeSearch([
      item.titleTe, item.titleEn, item.descriptionTe, item.descriptionEn,
      item.category, item.location || '', ...item.tags,
    ].join(' '));
    return terms.every(term => haystack.includes(term));
  });
}
