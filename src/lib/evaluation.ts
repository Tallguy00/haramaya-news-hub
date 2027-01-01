import { z } from 'zod';
export const userGroups = ['University Student','Academic Staff','University Administrator','Alumni or Public Visitor'] as const;
export const ratingFields = [ ['navigation','Ease of navigation'], ['finding_news','Ease of finding news articles'], ['search','Search functionality'], ['organization','Content organization'], ['design','Website design and appearance'], ['mobile','Mobile responsiveness'], ['satisfaction','Overall satisfaction'] ] as const;
const rating = z.number().int().min(1).max(5);
const feedback = z.string().trim().min(1, 'Please enter feedback, or “None”.').max(2000);
export const evaluationSchema = z.object({id:z.string().uuid(),tester_name:z.string().trim().max(100),user_group:z.enum(userGroups),navigation:rating,finding_news:rating,search:rating,organization:rating,design:rating,mobile:rating,satisfaction:rating,liked:feedback,problems:feedback,improvements:feedback});
export type EvaluationInput = z.infer<typeof evaluationSchema>;
export function usabilityScore(e: Pick<EvaluationInput,'navigation'|'finding_news'|'search'|'organization'|'design'|'mobile'>) { return (e.navigation+e.finding_news+e.search+e.organization+e.design+e.mobile)/6; }
export function coverage(c: {students:number;staff:number;administrators:number;visitors:number}) { return c.students>=2 && c.staff>=1 && c.administrators>=1 && c.visitors>=1; }
export const summarySchema=z.object({completed:z.number(),satisfaction:z.number().nullable(),usability:z.number().nullable(),navigation:z.number().nullable(),finding_news:z.number().nullable(),search:z.number().nullable(),organization:z.number().nullable(),design:z.number().nullable(),mobile:z.number().nullable(),students:z.number(),staff:z.number(),administrators:z.number(),visitors:z.number()});
