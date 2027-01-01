import {describe,it,expect} from 'vitest';
import {evaluationSchema,usabilityScore,coverage} from '../lib/evaluation';
const valid={id:'123e4567-e89b-42d3-a456-426614174000',tester_name:'',user_group:'University Student',navigation:1,finding_news:2,search:3,organization:4,design:5,mobile:3,satisfaction:5,liked:'Clear categories',problems:'None',improvements:'None'};
describe('evaluation rules',()=>{
 it('allows optional tester name and all seven 1–5 ratings',()=>expect(evaluationSchema.safeParse(valid).success).toBe(true));
 it.each(['navigation','finding_news','search','organization','design','mobile','satisfaction'])('rejects an out-of-range or missing %s rating',key=>{expect(evaluationSchema.safeParse({...valid,[key]:6}).success).toBe(false);expect(evaluationSchema.safeParse({...valid,[key]:undefined}).success).toBe(false)});
 it('requires a representative user group',()=>expect(evaluationSchema.safeParse({...valid,user_group:'Unknown'}).success).toBe(false));
 it('requires written feedback and bounds its length',()=>{expect(evaluationSchema.safeParse({...valid,problems:' '}).success).toBe(false);expect(evaluationSchema.safeParse({...valid,liked:'x'.repeat(2001)}).success).toBe(false)});
 it('excludes overall satisfaction from the usability average',()=>expect(usabilityScore(valid)).toBe(3));
 it('requires two students plus staff, administrator, and public visitor coverage',()=>{expect(coverage({students:2,staff:1,administrators:1,visitors:1})).toBe(true);expect(coverage({students:1,staff:2,administrators:1,visitors:1})).toBe(false)});
});
