import type { Loc } from '../types';

export interface EventDef {
  id: string;
  name: Loc;
  icon: string;
  /** Group id — such events render collapsed under one parent in the list */
  group?: string;
}

/** Collapsible groups shown in the event list. */
export const EVENT_GROUPS: Record<string, { name: Loc; icon: string }> = {
  'alliance-duel': { name: { ru: 'Дуэль альянсов', en: 'Alliance Duel' }, icon: '⚔️' },
};

/**
 * Events worth planning resources for. Events that need no stockpiling
 * (guardian battle, championship, auction, royal pass, etc.) are intentionally
 * not listed. Scoring rules live in the Supabase database (rules +
 * event_rules tables); this file only lists the events themselves.
 */
export const EVENTS: EventDef[] = [
  // Alliance Duel runs a week with a different theme each day — one event per day.
  { id: 'alliance-duel-mon', name: { ru: 'Дуэль альянсов — Пн', en: 'Alliance Duel — Mon' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-tue', name: { ru: 'Дуэль альянсов — Вт', en: 'Alliance Duel — Tue' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-wed', name: { ru: 'Дуэль альянсов — Ср', en: 'Alliance Duel — Wed' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-thu', name: { ru: 'Дуэль альянсов — Чт', en: 'Alliance Duel — Thu' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-fri', name: { ru: 'Дуэль альянсов — Пт', en: 'Alliance Duel — Fri' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-sat', name: { ru: 'Дуэль альянсов — Сб', en: 'Alliance Duel — Sat' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-sun', name: { ru: 'Дуэль альянсов — Вс', en: 'Alliance Duel — Sun' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'greatest-hunt', name: { ru: 'Величайшая охота', en: 'Greatest Hunt' }, icon: '⚡' },
  { id: 'champion-trial', name: { ru: 'Испытание чемпиона', en: 'Champion Trial' }, icon: '🗡️' },
];

/** Day keys indexed by Date.getDay() (0 = Sunday). */
export const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

export function todayDuelId(): string {
  return `alliance-duel-${DAY_KEYS[new Date().getDay()]}`;
}
