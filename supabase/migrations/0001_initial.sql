-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text not null,
  full_name text,
  avatar_url text,
  current_family_id uuid, -- FK added later to avoid circular dep issues on creation if needed, or just standard
  updated_at timestamp with time zone
);

alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- FAMILIES
create table families (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  invite_code text unique,
  created_at timestamp with time zone default now()
);

alter table families enable row level security;

-- FAMILY MEMBERS
create table family_members (
  family_id uuid references families(id) on delete cascade not null,
  user_id uuid references profiles(id) on delete cascade not null,
  role text check (role in ('admin', 'member')) default 'member',
  primary key (family_id, user_id)
);

alter table family_members enable row level security;

-- Add FK back to profiles
alter table profiles add constraint profiles_current_family_id_fkey foreign key (current_family_id) references families(id) on delete set null;

-- RLS POLICIES FOR FAMILIES

-- Users can see families they are members of
create policy "Users can view families they belong to" on families
  for select using (
    exists (
      select 1 from family_members
      where family_members.family_id = families.id
      and family_members.user_id = auth.uid()
    )
  );

-- Users can create families (anyone authenticated)
create policy "Authenticated users can create families" on families
  for insert with check (auth.role() = 'authenticated');

-- RLS POLICIES FOR FAMILY MEMBERS

-- Users can view members of their families
create policy "Users can view members of their families" on family_members
  for select using (
    exists (
      select 1 from family_members as my_membership
      where my_membership.family_id = family_members.family_id
      and my_membership.user_id = auth.uid()
    )
  );

-- Admins can add members (or just users joining via code? Logic handles join, usually purely server side or 'insert' policy needed)
-- For now, allow self-insert if you have a valid invite code logic checking (logic in function likely), OR simple insert for 'authenticated'.
-- Let's allow users to insert themselves (Join).
create policy "Users can join families" on family_members
  for insert with check (auth.uid() = user_id);

-- TRIGGER TO CREATE PROFILE ON SIGNUP
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
