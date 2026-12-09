import { describe, expect, it } from 'vitest';
import { sampleContent } from '../data/content';
import { normalizeSearch, searchContent } from './search';

describe('bilingual catalogue search', () => {
  it('normalises punctuation and case', () => expect(normalizeSearch('  Om, NAMO! ')).toBe('om namo'));
  it('finds Telugu titles', () => expect(searchContent(sampleContent, 'వేంకటేశ్వర').some(item => item.slug === 'sri-venkateswara')).toBe(true));
  it('finds English content case-insensitively', () => expect(searchContent(sampleContent, 'HANUMAN').length).toBeGreaterThan(0));
  it('filters by type', () => expect(searchContent(sampleContent, 'Shiva', 'mantra').every(item => item.type === 'mantra')).toBe(true));
});
