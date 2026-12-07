import { useEffect, useMemo, useRef, useState } from 'react';
import { CalculatorCard } from './components/CalculatorCard';
import { EventList } from './components/EventList';
import { EVENTS, getEventDef } from './data/events';
import { t } from './i18n';
import { loadState, parseState, saveState } from './lib/storage';
import type { AppState, Lang, Row } from './types';

const DEFAULT_STATE: AppState = { lang: 'ru', activeEventId: 'alliance-duel', events: {} };

let rowSeq = 0;
function newRow(): Row {
  rowSeq += 1;
  return { id: `r${Date.now()}-${rowSeq}`, label: null, labelCustom: '', value: '', coeff: '' };
}

function defaultRowsFor(eventId: string): Row[] {
  const def = getEventDef(eventId);
  return (def?.defaultRows ?? []).map((label) => ({
    id: `d-${eventId}-${label.ru}`,
    label,
    labelCustom: null,
    value: '',
    coeff: '',
  }));
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState(DEFAULT_STATE));
  const [importError, setImportError] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const def = getEventDef(state.activeEventId) ?? EVENTS[0];
  const rows = useMemo(
    () => state.events[def.id]?.rows ?? defaultRowsFor(def.id),
    [state.events, def.id],
  );

  const setEventRows = (eventId: string, nextRows: Row[]) =>
    setState((s) => ({ ...s, events: { ...s.events, [eventId]: { rows: nextRows } } }));

  const updateRow = (rowId: string, patch: Partial<Row>) =>
    setEventRows(def.id, rows.map((r) => (r.id === rowId ? { ...r, ...patch } : r)));

  const addRow = () => setEventRows(def.id, [...rows, newRow()]);
  const removeRow = (rowId: string) => setEventRows(def.id, rows.filter((r) => r.id !== rowId));
  const resetValues = () => setEventRows(def.id, rows.map((r) => ({ ...r, value: '' })));

  const setLang = (lang: Lang) => setState((s) => ({ ...s, lang }));
  const selectEvent = (id: string) => setState((s) => ({ ...s, activeEventId: id }));

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kingdom-guard-calculator.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = (file: File) => {
    file.text().then((raw) => {
      const parsed = parseState(raw);
      if (parsed) {
        setState(parsed);
        setImportError(false);
      } else {
        setImportError(true);
      }
    });
  };

  return (
    <div className="app">
      <header className="topbar">
        <h1>{t('appTitle', state.lang)}</h1>
        <div className="topbar-actions">
          <div className="lang-toggle" role="group">
            <button className={state.lang === 'ru' ? 'active' : ''} onClick={() => setLang('ru')}>
              RU
            </button>
            <button className={state.lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>
              EN
            </button>
          </div>
          <button className="btn" onClick={exportJson}>
            {t('exportBtn', state.lang)}
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>
            {t('importBtn', state.lang)}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) importJson(f);
              e.target.value = '';
            }}
          />
        </div>
      </header>
      {importError && <p className="import-error">{t('importError', state.lang)}</p>}
      <div className="layout">
        <EventList events={EVENTS} activeId={def.id} lang={state.lang} onSelect={selectEvent} />
        <main className="content">
          <CalculatorCard
            def={def}
            rows={rows}
            lang={state.lang}
            onAddRow={addRow}
            onRemoveRow={removeRow}
            onUpdateRow={updateRow}
            onResetValues={resetValues}
          />
        </main>
      </div>
    </div>
  );
}
