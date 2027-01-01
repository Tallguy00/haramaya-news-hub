import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { evaluationSchema, summarySchema } from './evaluation';
export const submitEvaluation=createServerFn({method:'POST'}).inputValidator(evaluationSchema).handler(async({data})=>{
 const {supabasePublic}=await import('@/integrations/supabase/client.server');
 const {error}=await supabasePublic.from('prototype_evaluations').insert(data);
 if(error) { return {ok:false,message:error.code==='23505'?'This evaluation has already been submitted.':'Your evaluation could not be saved. Please try again.'}; }
 return {ok:true,message:'Your evaluation has been saved. Thank you for helping improve the prototype.'};
});
export const getEvaluations=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).inputValidator(z.object({page:z.number().int().min(0).max(100000)})).handler(async({context,data})=>{
 const {data:admin,error:roleError}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(roleError || !admin) return {allowed:false as const};
 const [summary,rows]=await Promise.all([context.supabase.rpc('evaluation_summary'),context.supabase.from('prototype_evaluations').select('*').order('created_at',{ascending:false}).order('id').range(data.page*10,data.page*10+9)]);
 if(summary.error || rows.error) throw new Error('Results could not be loaded. Please retry.');
 return {allowed:true as const,summary:summarySchema.parse(summary.data),rows:rows.data};
});
