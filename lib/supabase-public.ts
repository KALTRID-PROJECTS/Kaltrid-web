import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Public, cookie-less Supabase client for reading published content.
 * Using this (instead of the cookie-based SSR client) keeps marketing pages
 * statically renderable with ISR. Access is governed entirely by RLS.
 */
let client: SupabaseClient | null = null;

export function publicSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}
