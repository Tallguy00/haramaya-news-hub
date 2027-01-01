create type public.app_role as enum ('admin');
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, role public.app_role not null, unique(user_id,role));
grant select on public.user_roles to authenticated; grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Read own roles" on public.user_roles for select to authenticated using (user_id=(select auth.uid()));
create function public.has_role(_user_id uuid,_role public.app_role) returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.user_roles where user_id=_user_id and role=_role) $$;
revoke execute on function public.has_role(uuid,public.app_role) from public,anon; grant execute on function public.has_role(uuid,public.app_role) to authenticated,service_role;
create table public.prototype_evaluations (
 id uuid primary key, created_at timestamptz not null default now(), tester_name text not null default '' check(length(tester_name)<=100),
 user_group text not null check(user_group in ('University Student','Academic Staff','University Administrator','Alumni or Public Visitor')),
 navigation smallint not null check(navigation between 1 and 5), finding_news smallint not null check(finding_news between 1 and 5), search smallint not null check(search between 1 and 5), organization smallint not null check(organization between 1 and 5), design smallint not null check(design between 1 and 5), mobile smallint not null check(mobile between 1 and 5), satisfaction smallint not null check(satisfaction between 1 and 5),
 liked text not null check(length(trim(liked)) between 1 and 2000), problems text not null check(length(trim(problems)) between 1 and 2000), improvements text not null check(length(trim(improvements)) between 1 and 2000)
);
create index prototype_evaluations_created_idx on public.prototype_evaluations(created_at desc,id);
grant insert on public.prototype_evaluations to anon,authenticated; grant select on public.prototype_evaluations to authenticated; grant all on public.prototype_evaluations to service_role;
alter table public.prototype_evaluations enable row level security;
create policy "Submit evaluations" on public.prototype_evaluations for insert to anon,authenticated with check(true);
create policy "Admins read evaluations" on public.prototype_evaluations for select to authenticated using ((select public.has_role((select auth.uid()),'admin')));
create function public.evaluation_summary() returns jsonb language sql stable security invoker set search_path=public as $$ select jsonb_build_object('completed',count(*),'satisfaction',avg(satisfaction),'usability',avg((navigation+finding_news+search+organization+design+mobile)/6.0),'navigation',avg(navigation),'finding_news',avg(finding_news),'search',avg(search),'organization',avg(organization),'design',avg(design),'mobile',avg(mobile),'students',count(*) filter(where user_group='University Student'),'staff',count(*) filter(where user_group='Academic Staff'),'administrators',count(*) filter(where user_group='University Administrator'),'visitors',count(*) filter(where user_group='Alumni or Public Visitor')) from public.prototype_evaluations $$;
revoke execute on function public.evaluation_summary() from public,anon; grant execute on function public.evaluation_summary() to authenticated;