import { createClient, SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;

/**
 * Table schema (run this in Supabase SQL editor once you create a project):
 *
 * create table profiles (
 *   id uuid primary key default gen_random_uuid(),
 *   user_id uuid references auth.users(id),
 *   name text,
 *   company_name text,
 *   sector text,
 *   target_audience text,
 *   gender text,
 *   category text,
 *   is_first_time_venture boolean,
 *   ownership_pct numeric,
 *   state text,
 *   country text,
 *   contact_number text,
 *   annual_income numeric,
 *   age integer,
 *   created_at timestamp with time zone default now()
 * );
 *
 * alter table profiles enable row level security;
 * create policy "Users manage their own profile"
 *   on profiles for all
 *   using (auth.uid() = user_id);
 */
