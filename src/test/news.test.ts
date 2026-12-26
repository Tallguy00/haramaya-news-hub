import {describe,it,expect} from 'vitest';
import {filterArticles} from '@/lib/news';
describe('Newspaper information finding',()=>{
 it('finds keyword matches without case sensitivity',()=>{expect(filterArticles({q:'SUSTAINABLE'}).map(a=>a.slug)).toEqual(['sustainable-agriculture']);});
 it('limits articles to the selected category',()=>{expect(filterArticles({category:'Announcements'})).toHaveLength(3);});
 it('combines author department and content type filters',()=>{expect(filterArticles({author:'Hana Bekele',department:'Agriculture',type:'Feature'}).map(a=>a.slug)).toEqual(['sustainable-agriculture']);});
 it('includes the selected publication date and excludes earlier dates',()=>{expect(filterArticles({date:'2026-12-25'}).map(a=>a.slug)).toEqual(['a-new-chapter','registration-notice']);});
 it('finds the selected hierarchical subcategory',()=>{expect(filterArticles({category:'Campus Life',topic:'Clubs'}).map(a=>a.slug)).toEqual(['student-clubs']);});
 it('returns no matches for contradictory filters',()=>{expect(filterArticles({category:'Education',type:'Event'})).toHaveLength(0);});
 it('orders search results newest first',()=>{const results=filterArticles({});expect(results.at(0)?.date).toBe('2026-12-25');expect(results.at(-1)?.date).toBe('2026-12-16');});
});
