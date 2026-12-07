import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, SUPABASE_ANON_KEY, SUPABASE_URL } from '../config';
import type { EventRule, Rule, ScoringData } from '../types';

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return client;
}

/** Fetch the full scoring database, or null when unavailable (offline / not configured). */
export async function fetchScoringData(): Promise<ScoringData | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const [rulesRes, linksRes] = await Promise.all([
    sb.from('rules').select('id, kind, name_ru, name_en, unit, points, notes, icon').order('name_ru'),
    sb.from('event_rules').select('event_id, rule_id, multiplier, position').order('position'),
  ]);
  if (rulesRes.error || linksRes.error) return null;
  return {
    rules: (rulesRes.data ?? []) as Rule[],
    eventRules: (linksRes.data ?? []) as EventRule[],
  };
}

export async function signIn(email: string, password: string): Promise<string | null> {
  const sb = getSupabase();
  if (!sb) return 'Supabase is not configured';
  const { error } = await sb.auth.signInWithPassword({ email, password });
  return error ? error.message : null;
}

export async function signOut(): Promise<void> {
  await getSupabase()?.auth.signOut();
}

export async function isAdmin(): Promise<boolean> {
  const sb = getSupabase();
  if (!sb) return false;
  const { data } = await sb.auth.getSession();
  return Boolean(data.session);
}

export async function upsertRule(rule: Partial<Rule> & { id?: string }): Promise<string | null> {
  const sb = getSupabase();
  if (!sb) return 'no-db';
  const payload = {
    kind: rule.kind ?? 'action',
    name_ru: rule.name_ru ?? '',
    name_en: rule.name_en ?? '',
    unit: rule.unit ?? 'шт',
    points: Number(rule.points ?? 0),
    notes: rule.notes ?? null,
    icon: rule.icon ?? null,
    updated_at: new Date().toISOString(),
  };
  const { error } = rule.id
    ? await sb.from('rules').update(payload).eq('id', rule.id)
    : await sb.from('rules').insert(payload);
  return error ? error.message : null;
}

export async function deleteRule(id: string): Promise<string | null> {
  const sb = getSupabase();
  if (!sb) return 'no-db';
  const { error } = await sb.from('rules').delete().eq('id', id);
  return error ? error.message : null;
}

/** Replace the full rule set linked to an event. */
export async function setEventRules(
  eventId: string,
  links: Array<{ rule_id: string; multiplier: number }>,
): Promise<string | null> {
  const sb = getSupabase();
  if (!sb) return 'no-db';
  const { error: delErr } = await sb.from('event_rules').delete().eq('event_id', eventId);
  if (delErr) return delErr.message;
  if (links.length === 0) return null;
  const { error } = await sb.from('event_rules').insert(
    links.map((l, i) => ({
      event_id: eventId,
      rule_id: l.rule_id,
      multiplier: l.multiplier,
      position: i,
    })),
  );
  return error ? error.message : null;
}
