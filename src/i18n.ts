import type { Lang, Loc } from './types';

export const UI = {
  appTitle: { ru: 'Kingdom Guard — калькулятор событий', en: 'Kingdom Guard — Event Calculator' },
  events: { ru: 'События', en: 'Events' },
  soon: { ru: 'скоро', en: 'soon' },
  total: { ru: 'Итого очков', en: 'Total points' },
  rowLabel: { ru: 'Что считаем', en: 'What to count' },
  colValue: { ru: 'Значение', en: 'Value' },
  colCoeff: { ru: 'Очков за единицу', en: 'Points per unit' },
  colPoints: { ru: 'Очки', en: 'Points' },
  addRow: { ru: '+ Строка', en: '+ Add row' },
  removeRow: { ru: 'Удалить строку', en: 'Remove row' },
  resetValues: { ru: 'Сбросить значения', en: 'Reset values' },
  exportBtn: { ru: 'Экспорт', en: 'Export' },
  importBtn: { ru: 'Импорт', en: 'Import' },
  importError: { ru: 'Не удалось прочитать файл: ожидается JSON, экспортированный из этого калькулятора.', en: 'Could not read file: expected JSON exported from this calculator.' },
  invalidHint: { ru: 'Можно вводить только числа ≥ 0 (запятая = точка).', en: 'Numbers ≥ 0 only (comma = dot).' },
  emptyRows: { ru: 'Строк пока нет — добавьте первую.', en: 'No rows yet — add the first one.' },
  coeffHint: { ru: 'Коэффициенты очков пустые — впишите свои (сохранятся в этом браузере).', en: 'Point coefficients are empty — enter your own (saved in this browser).' },
} satisfies Record<string, Loc>;

export function t(key: keyof typeof UI, lang: Lang): string {
  return UI[key][lang];
}
