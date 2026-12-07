import type { Lang, Loc } from './types';

export const UI = {
  appTitle: { ru: 'Kingdom Guard — калькулятор событий', en: 'Kingdom Guard — Event Calculator' },
  events: { ru: 'События', en: 'Events' },
  soon: { ru: 'скоро', en: 'soon' },
  total: { ru: 'Итого очков', en: 'Total points' },
  colWhat: { ru: 'Что считаем', en: 'What to count' },
  colPerUnit: { ru: 'Очков за единицу', en: 'Points per unit' },
  colQuantity: { ru: 'У вас есть', en: 'You have' },
  colPoints: { ru: 'Очки', en: 'Points' },
  resetValues: { ru: 'Сбросить значения', en: 'Reset values' },
  exportBtn: { ru: 'Экспорт', en: 'Export' },
  importBtn: { ru: 'Импорт', en: 'Import' },
  importError: {
    ru: 'Не удалось прочитать файл: ожидается JSON, экспортированный из этого калькулятора.',
    en: 'Could not read file: expected JSON exported from this calculator.',
  },
  invalidHint: { ru: 'Можно вводить только числа ≥ 0 (запятая = точка).', en: 'Numbers ≥ 0 only (comma = dot).' },
  dbLoading: { ru: 'Загрузка базы правил…', en: 'Loading rules database…' },
  dbOffline: { ru: 'База недоступна — показана последняя сохранённая копия.', en: 'Database unavailable — showing the last cached copy.' },
  dbUnconfigured: { ru: 'База правил ещё не подключена (ждём Supabase).', en: 'Rules database not connected yet (waiting for Supabase).' },
  noRulesForEvent: {
    ru: 'Для этого события правил в базе ещё нет — добавьте их в админке 🔑',
    en: 'No rules for this event in the database yet — add them in the admin panel 🔑',
  },
  adminBtn: { ru: '🔑 Админка', en: '🔑 Admin' },
  adminTitle: { ru: 'Админка — база правил', en: 'Admin — rules database' },
  loginTitle: { ru: 'Вход для администратора', en: 'Admin sign in' },
  email: { ru: 'Email', en: 'Email' },
  password: { ru: 'Пароль', en: 'Password' },
  signIn: { ru: 'Войти', en: 'Sign in' },
  signOut: { ru: 'Выйти', en: 'Sign out' },
  close: { ru: 'Закрыть', en: 'Close' },
  rulesTitle: { ru: 'Правила (предмет/действие → очки)', en: 'Rules (item/action → points)' },
  addRule: { ru: '+ Добавить правило', en: '+ Add rule' },
  save: { ru: 'Сохранить', en: 'Save' },
  remove: { ru: 'Удалить', en: 'Delete' },
  kindItem: { ru: 'предмет', en: 'item' },
  kindAction: { ru: 'действие', en: 'action' },
  colNameRu: { ru: 'Название RU', en: 'Name RU' },
  colNameEn: { ru: 'Название EN', en: 'Name EN' },
  colKind: { ru: 'Тип', en: 'Kind' },
  colIcon: { ru: 'Иконка', en: 'Icon' },
  colUnit: { ru: 'Ед.', en: 'Unit' },
  colPointsPer: { ru: 'Очков', en: 'Points' },
  linkTitle: { ru: 'Правила события', en: 'Event rules' },
  linkHint: {
    ru: 'Отметьте правила, которые дают очки на событии, и множитель (обычно 1).',
    en: 'Tick the rules that score on this event and set a multiplier (usually 1).',
  },
  multiplier: { ru: '×', en: '×' },
  saveLinks: { ru: 'Сохранить привязку', en: 'Save links' },
  savedOk: { ru: 'Сохранено ✓', en: 'Saved ✓' },
} satisfies Record<string, Loc>;

export function t(key: keyof typeof UI, lang: Lang): string {
  return UI[key][lang];
}
