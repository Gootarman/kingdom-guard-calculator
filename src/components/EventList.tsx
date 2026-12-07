import type { EventDef } from '../data/events';
import { t } from '../i18n';
import type { Lang } from '../types';

interface Props {
  events: EventDef[];
  activeId: string;
  lang: Lang;
  /** eventId -> number of scoring rules linked in the database */
  linkedCounts: Record<string, number>;
  onSelect: (id: string) => void;
}

export function EventList({ events, activeId, lang, linkedCounts, onSelect }: Props) {
  return (
    <nav className="event-list" aria-label={t('events', lang)}>
      <h2 className="event-list-title">{t('events', lang)}</h2>
      <ul>
        {events.map((e) => (
          <li key={e.id}>
            <button
              className={`event-chip${e.id === activeId ? ' active' : ''}`}
              onClick={() => onSelect(e.id)}
            >
              <span className="event-icon">{e.icon}</span>
              <span className="event-name">{e.name[lang]}</span>
              {!linkedCounts[e.id] && <span className="badge-soon">{t('soon', lang)}</span>}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
