-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES (Safe creation)
create table if not exists profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text not null,
  full_name text,
  avatar_url text,
  updated_at timestamp with time zone
);

-- Add columns safely
do $$
begin
  if not exists (select 1 from information_schema.columns where table_name = 'profiles' and column_name = 'current_family_id') then
    alter table profiles add column current_family_id uuid;
  end if;
  -- My ap uses full_name, existing db uses display_name. We add full_name.
  if not exists (select 1 from information_schema.columns where table_name = 'profiles' and column_name = 'full_name') then
    alter table profiles add column full_name text;
  end if;
end $$;

-- FAMILIES
create table if not exists families (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  invite_code text unique,
  created_at timestamp with time zone default now()
);

-- FAMILY MEMBERS
create table if not exists family_members (
  family_id uuid references families(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  role text check (role in ('admin', 'member')) default 'member',
  primary key (family_id, user_id)
);

-- FK safe add
do $$
begin
  if not exists (select 1 from information_schema.table_constraints where constraint_name = 'profiles_current_family_id_fkey') then
    alter table profiles add constraint profiles_current_family_id_fkey foreign key (current_family_id) references families(id) on delete set null;
  end if;
end $$;

-- RLS
alter table profiles enable row level security;
alter table families enable row level security;
alter table family_members enable row level security;

-- POLICIES
drop policy if exists "Public profiles are viewable by everyone." on profiles;
create policy "Public profiles are viewable by everyone." on profiles for select using (true);

drop policy if exists "Users can insert their own profile." on profiles;
create policy "Users can insert their own profile." on profiles for insert with check (auth.uid() = id);

drop policy if exists "Users can update own profile." on profiles;
create policy "Users can update own profile." on profiles for update using (auth.uid() = id);

drop policy if exists "Users can view families they belong to" on families;
create policy "Users can view families they belong to" on families for select using (
    exists (
      select 1 from family_members
      where family_members.family_id = families.id
      and family_members.user_id = auth.uid()
    )
);

drop policy if exists "Authenticated users can create families" on families;
create policy "Authenticated users can create families" on families for insert with check (auth.role() = 'authenticated');

drop policy if exists "Users can view members of their families" on family_members;
create policy "Users can view members of their families" on family_members for select using (
    exists (
      select 1 from family_members as my_membership
      where my_membership.family_id = family_members.family_id
      and my_membership.user_id = auth.uid()
    )
);

drop policy if exists "Users can join families" on family_members;
create policy "Users can join families" on family_members for insert with check (auth.uid() = user_id);

-- TRIGGER
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
