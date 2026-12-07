import type { Loc } from '../types';

export interface EventDef {
  id: string;
  name: Loc;
  icon: string;
  /** Pre-filled row labels; empty list = the user builds rows themselves */
  defaultRows: Loc[];
}

/**
 * Registry of periodic Kingdom Guard events (names taken from the in-game
 * event list). Scoring coefficients are intentionally NOT hardcoded: public
 * point tables are unavailable, so every coefficient is user-editable and
 * persisted in localStorage.
 */
export const EVENTS: EventDef[] = [
  { id: 'guardian-battle', name: { ru: 'Бой Стража Альянса', en: 'Alliance Guardian Battle' }, icon: '🛡️', defaultRows: [] },
  { id: 'alliance-championship', name: { ru: 'Чемпионат Альянса', en: 'Alliance Championship' }, icon: '🏅', defaultRows: [] },
  { id: 'lava-trial', name: { ru: 'Испытание Лавы', en: 'Lava Trial' }, icon: '🌋', defaultRows: [] },
  { id: 'invasion', name: { ru: 'Нашествие', en: 'Invasion' }, icon: '👹', defaultRows: [] },
  { id: 'wolf-trial', name: { ru: 'Испытание Волк', en: 'Wolf Trial' }, icon: '🐺', defaultRows: [] },
  { id: 'villain-battlefield', name: { ru: 'Поле Боя Злодеев', en: 'Villain Battlefield' }, icon: '😈', defaultRows: [] },
  { id: 'kill-monster', name: { ru: 'Убейте Монстра', en: 'Kill the Monster' }, icon: '👾', defaultRows: [] },
  { id: 'auction', name: { ru: 'Аукцион', en: 'Auction' }, icon: '🔨', defaultRows: [] },
  { id: 'inter-server', name: { ru: 'Межсерверное событие', en: 'Inter-Server Event' }, icon: '🏰', defaultRows: [] },
  { id: 'depths-ruins', name: { ru: 'Глубина: Руины', en: 'Depths: Ruins' }, icon: '🐚', defaultRows: [] },
  { id: 'dragon-war', name: { ru: 'Война Драконов', en: 'Dragon War' }, icon: '🐉', defaultRows: [] },
  { id: 'royal-pass', name: { ru: 'Королевский абонемент', en: 'Royal Pass' }, icon: '🎫', defaultRows: [] },
  { id: 'greatest-hunt', name: { ru: 'Величайшая охота', en: 'Greatest Hunt' }, icon: '⚡', defaultRows: [] },
  { id: 'champion-trial', name: { ru: 'Испытание чемпиона', en: 'Champion Trial' }, icon: '🗡️', defaultRows: [] },
  { id: 'zelli-workshop', name: { ru: 'Рождественская Мастерская Зеллий', en: "Zelli's Christmas Workshop" }, icon: '🎁', defaultRows: [] },
  {
    id: 'alliance-duel',
    name: { ru: 'Дуэль альянсов', en: 'Alliance Duel' },
    icon: '⚔️',
    defaultRows: [
      { ru: 'Монстры убито (шт)', en: 'Monsters killed (pcs)' },
      { ru: 'Войска противника (млн)', en: 'Enemy troops (M)' },
      { ru: 'Ресурсы потрачено (млн)', en: 'Resources spent (M)' },
    ],
  },
  { id: 'worlds-adventure', name: { ru: 'Приключение в мирах', en: 'Worlds Adventure' }, icon: '🌍', defaultRows: [] },
];

export function getEventDef(id: string): EventDef | undefined {
  return EVENTS.find((e) => e.id === id);
}
