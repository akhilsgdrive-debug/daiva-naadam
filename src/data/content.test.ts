import { describe,expect,it } from 'vitest';
import { content } from './content';

const types=['deity','stotram','mantra','song','temple','festival','article'];
describe('editorial content integrity',()=>{
  it('contains every required major content type',()=>{for(const type of types)expect(content.some(item=>item.type===type),type).toBe(true)});
  it('has unique slugs',()=>{const slugs=content.map(item=>item.slug);expect(new Set(slugs).size).toBe(slugs.length)});
  it('provides Telugu and English titles and descriptions',()=>{for(const item of content){expect(item.titleTe.trim(),item.slug).not.toBe('');expect(item.titleEn.trim(),item.slug).not.toBe('');expect(item.descriptionTe.trim(),item.slug).not.toBe('');expect(item.descriptionEn.trim(),item.slug).not.toBe('')}});
  it('does not attach unverified sample audio',()=>{for(const item of content.filter(i=>i.type==='song'))expect(item.audioUrl,item.slug).toBeUndefined()});
  it('uses secure URLs for verified official links',()=>{for(const item of content.filter(i=>i.officialUrl))expect(item.officialUrl,item.slug).toMatch(/^https:\/\//)});
  it('contains all nine requested deity introductions',()=>{expect(content.filter(i=>i.type==='deity')).toHaveLength(9)});
});
