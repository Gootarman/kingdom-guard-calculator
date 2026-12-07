// Supabase project settings. The anon key is safe to embed in the public
// bundle: Row Level Security restricts writes to authenticated admins.
export const SUPABASE_URL = '';
export const SUPABASE_ANON_KEY = '';

export const isSupabaseConfigured =
  SUPABASE_URL.startsWith('https://') && SUPABASE_ANON_KEY.length > 20;
