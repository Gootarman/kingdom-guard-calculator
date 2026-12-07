export type Lang = 'ru' | 'en';

export interface Loc {
  ru: string;
  en: string;
}

/** Scoring rule from the database: one item or action and the points it gives. */
export interface Rule {
  id: string;
  kind: 'item' | 'action';
  name_ru: string;
  name_en: string;
  unit: string;
  points: number;
  notes: string | null;
  /** Emoji or image URL shown next to the rule name */
  icon: string | null;
}

/** Links a rule to an event, with an optional multiplier (default 1). */
export interface EventRule {
  event_id: string;
  rule_id: string;
  multiplier: number;
  position: number;
}

export interface ScoringData {
  rules: Rule[];
  eventRules: EventRule[];
}

/** Quantities the player entered: eventId -> ruleId -> raw input string. */
export type Quantities = Record<string, Record<string, string>>;

export interface AppState {
  lang: Lang;
  activeEventId: string;
  quantities: Quantities;
}
