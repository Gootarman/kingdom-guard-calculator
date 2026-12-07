// Supabase project settings. The anon key is safe to embed in the public
// bundle: Row Level Security restricts writes to authenticated admins.
export const SUPABASE_URL = 'https://obkdtfgdikqencmouzmp.supabase.co';
export const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9ia2R0ZmdkaWtxZW5jbW91em1wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MzY1NDgsImV4cCI6MjExMjIxMjU0OH0.AnjQdf3wIO2DlxGGUNN_PxmqmqqV885rKXF2F-y3SUY';

export const isSupabaseConfigured =
  SUPABASE_URL.startsWith('https://') && SUPABASE_ANON_KEY.length > 20;
