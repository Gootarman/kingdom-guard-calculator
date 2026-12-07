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
 * Registry of periodic Kingdom Guard events (names taken from the in-game
 * event list). Scoring rules live in the Supabase database (rules +
 * event_rules tables); this file only lists the events themselves.
 */
export const EVENTS: EventDef[] = [
  { id: 'guardian-battle', name: { ru: 'Бой Стража Альянса', en: 'Alliance Guardian Battle' }, icon: '🛡️' },
  { id: 'alliance-championship', name: { ru: 'Чемпионат Альянса', en: 'Alliance Championship' }, icon: '🏅' },
  { id: 'lava-trial', name: { ru: 'Испытание Лавы', en: 'Lava Trial' }, icon: '🌋' },
  { id: 'invasion', name: { ru: 'Нашествие', en: 'Invasion' }, icon: '👹' },
  { id: 'wolf-trial', name: { ru: 'Испытание Волк', en: 'Wolf Trial' }, icon: '🐺' },
  { id: 'villain-battlefield', name: { ru: 'Поле Боя Злодеев', en: 'Villain Battlefield' }, icon: '😈' },
  { id: 'kill-monster', name: { ru: 'Убейте Монстра', en: 'Kill the Monster' }, icon: '👾' },
  { id: 'auction', name: { ru: 'Аукцион', en: 'Auction' }, icon: '🔨' },
  { id: 'inter-server', name: { ru: 'Межсерверное событие', en: 'Inter-Server Event' }, icon: '🏰' },
  { id: 'depths-ruins', name: { ru: 'Глубина: Руины', en: 'Depths: Ruins' }, icon: '🐚' },
  { id: 'dragon-war', name: { ru: 'Война Драконов', en: 'Dragon War' }, icon: '🐉' },
  { id: 'royal-pass', name: { ru: 'Королевский абонемент', en: 'Royal Pass' }, icon: '🎫' },
  { id: 'greatest-hunt', name: { ru: 'Величайшая охота', en: 'Greatest Hunt' }, icon: '⚡' },
  { id: 'champion-trial', name: { ru: 'Испытание чемпиона', en: 'Champion Trial' }, icon: '🗡️' },
  { id: 'zelli-workshop', name: { ru: 'Рождественская Мастерская Зеллий', en: 'Zelli Christmas Workshop' }, icon: '🎁' },
  // Alliance Duel runs a week with a different theme each day — one event per day.
  { id: 'alliance-duel-mon', name: { ru: 'Дуэль альянсов — Пн', en: 'Alliance Duel — Mon' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-tue', name: { ru: 'Дуэль альянсов — Вт', en: 'Alliance Duel — Tue' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-wed', name: { ru: 'Дуэль альянсов — Ср', en: 'Alliance Duel — Wed' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-thu', name: { ru: 'Дуэль альянсов — Чт', en: 'Alliance Duel — Thu' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-fri', name: { ru: 'Дуэль альянсов — Пт', en: 'Alliance Duel — Fri' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-sat', name: { ru: 'Дуэль альянсов — Сб', en: 'Alliance Duel — Sat' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'alliance-duel-sun', name: { ru: 'Дуэль альянсов — Вс', en: 'Alliance Duel — Sun' }, icon: '⚔️', group: 'alliance-duel' },
  { id: 'worlds-adventure', name: { ru: 'Приключение в мирах', en: 'Worlds Adventure' }, icon: '🌍' },
];

/** Day keys indexed by Date.getDay() (0 = Sunday). */
export const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

export function todayDuelId(): string {
  return `alliance-duel-${DAY_KEYS[new Date().getDay()]}`;
}
