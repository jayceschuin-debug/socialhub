create table if not exists public.workspaces (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 owner_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
alter table public.workspaces enable row level security;
create policy "owners can view workspaces" on public.workspaces for select using (auth.uid()=owner_id);
create policy "owners can create workspaces" on public.workspaces for insert with check (auth.uid()=owner_id);
create policy "owners can update workspaces" on public.workspaces for update using (auth.uid()=owner_id);
create policy "owners can delete workspaces" on public.workspaces for delete using (auth.uid()=owner_id);