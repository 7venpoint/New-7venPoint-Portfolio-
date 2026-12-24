insert into storage.buckets(id,name,public) values('portfolio','portfolio',true) on conflict(id) do nothing;
create table cms_admins(user_id uuid primary key references auth.users on delete cascade);
create function cms_is_admin() returns boolean language sql stable security definer set search_path=public as $$select exists(select 1 from cms_admins where user_id=auth.uid())$$;
create table cms_items(id uuid primary key default gen_random_uuid(), type text not null check(type in('post','service','project','page')),
 title text not null, slug text not null, summary text, body text, image text, price text, url text, category text, tags text,
 published boolean not null default false, featured boolean not null default false, publish_at timestamptz, seo_title text, seo_description text,
 created_at timestamptz default now(), unique(type,slug));
create table cms_enquiries(id uuid primary key default gen_random_uuid(), name text not null check(length(name)<200), email text not null check(length(email)<200),
 subject text check(length(subject)<200), message text not null check(length(message)<5000), status text not null default 'new' check(status in('new','read','pending','resolved')), created_at timestamptz default now());
create table cms_settings(id int primary key check(id=1), data jsonb not null default '{}');
insert into cms_settings values(1,'{}');
alter table cms_admins enable row level security; alter table cms_items enable row level security;
alter table cms_enquiries enable row level security; alter table cms_settings enable row level security;
create policy a on cms_items for all using(cms_is_admin()) with check(cms_is_admin());
create policy p on cms_items for select using(published and (publish_at is null or publish_at<=now()));
create policy a on cms_enquiries for all using(cms_is_admin()) with check(cms_is_admin());
create policy i on cms_enquiries for insert with check(status='new');
create policy a on cms_settings for all using(cms_is_admin()) with check(cms_is_admin());
create policy p on cms_settings for select using(true);
drop policy if exists "cms admin files" on storage.objects;
create policy "cms admin files" on storage.objects for all to authenticated using(bucket_id='portfolio' and cms_is_admin()) with check(bucket_id='portfolio' and cms_is_admin());
