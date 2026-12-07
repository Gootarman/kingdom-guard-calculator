import type { Loc } from '../types';

export interface EventDef {
  id: string;
  name: Loc;
  icon: string;
}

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
  { id: 'alliance-duel', name: { ru: 'Дуэль альянсов', en: 'Alliance Duel' }, icon: '⚔️' },
  { id: 'worlds-adventure', name: { ru: 'Приключение в мирах', en: 'Worlds Adventure' }, icon: '🌍' },
];
