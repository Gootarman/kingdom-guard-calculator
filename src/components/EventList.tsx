import { useEffect, useState, type ReactNode } from 'react';
import { EVENT_GROUPS, type EventDef } from '../data/events';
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
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  // keep the group of the active event expanded
  useEffect(() => {
    const g = events.find((e) => e.id === activeId)?.group;
    if (g) setCollapsed((p) => ({ ...p, [g]: false }));
  }, [activeId, events]);

  const chips: ReactNode[] = [];
  const renderedGroups = new Set<string>();

  for (const e of events) {
    if (e.group) {
      if (renderedGroups.has(e.group)) continue;
      renderedGroups.add(e.group);
      const children = events.filter((c) => c.group === e.group);
      const group = EVENT_GROUPS[e.group];
      const hasAnyRules = children.some((c) => linkedCounts[c.id] > 0);
      const containsActive = children.some((c) => c.id === activeId);
      const open = !collapsed[e.group];
      chips.push(
        <li key={`group-${e.group}`}>
          <button
            className={`event-chip group-chip${containsActive ? ' active' : ''}`}
            onClick={() => setCollapsed((p) => ({ ...p, [e.group as string]: !p[e.group as string] }))}
          >
            <span className="event-icon">{group?.icon ?? '📁'}</span>
            <span className="event-name">{group ? group.name[lang] : e.group}</span>
            {!hasAnyRules && <span className="badge-soon">{t('soon', lang)}</span>}
            <span className="caret">{open ? '▾' : '▸'}</span>
          </button>
        </li>,
      );
      if (!open) continue;
      for (const c of children) chips.push(<li key={c.id}>{chip(c)}</li>);
    } else {
      chips.push(<li key={e.id}>{chip(e)}</li>);
    }
  }

  function chip(e: EventDef) {
    return (
      <button
        className={`event-chip${e.id === activeId ? ' active' : ''}${e.group ? ' child' : ''}`}
        onClick={() => onSelect(e.id)}
      >
        <span className="event-icon">{e.icon}</span>
        <span className="event-name">{e.name[lang]}</span>
        {!linkedCounts[e.id] && <span className="badge-soon">{t('soon', lang)}</span>}
      </button>
    );
  }

  return (
    <nav className="event-list" aria-label={t('events', lang)}>
      <h2 className="event-list-title">{t('events', lang)}</h2>
      <ul>{chips}</ul>
    </nav>
  );
}
