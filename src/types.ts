export type Lang = 'ru' | 'en';

export interface Loc {
  ru: string;
  en: string;
}

export interface Row {
  id: string;
  /** Localized default label from the event config; null for user-added rows */
  label: Loc | null;
  /** Set once the user renames the row; overrides `label` in both languages */
  labelCustom: string | null;
  /** Raw input strings; parsed at calculation time so typing never fights the user */
  value: string;
  coeff: string;
}

export interface EventState {
  rows: Row[];
}

export interface AppState {
  lang: Lang;
  activeEventId: string;
  events: Record<string, EventState>;
}
