import { useEffect, useMemo, useRef, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { CalculatorCard, type CalcRow } from './components/CalculatorCard';
import { EventList } from './components/EventList';
import { isSupabaseConfigured } from './config';
import { EVENTS, todayDuelId } from './data/events';
import { t } from './i18n';
import { fetchScoringData, isAdmin } from './lib/db';
import {
  loadScoringCache,
  loadState,
  parseState,
  saveScoringCache,
  saveState,
} from './lib/storage';
import type { AppState, Lang, ScoringData } from './types';

const DEFAULT_STATE: AppState = { lang: 'ru', activeEventId: todayDuelId(), quantities: {} };

type DbStatus = 'loading' | 'ok' | 'offline' | 'unconfigured';

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState(DEFAULT_STATE));
  const [scoring, setScoring] = useState<ScoringData | null>(() => loadScoringCache());
  const [dbStatus, setDbStatus] = useState<DbStatus>(isSupabaseConfigured ? 'loading' : 'unconfigured');
  const [adminOpen, setAdminOpen] = useState(false);
  const [admin, setAdmin] = useState(false);
  const [importError, setImportError] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const refresh = () => {
    if (!isSupabaseConfigured) {
      setDbStatus('unconfigured');
      return;
    }
    setDbStatus('loading');
    fetchScoringData().then((data) => {
      if (data) {
        setScoring(data);
        saveScoringCache(data);
        setDbStatus('ok');
      } else {
        setDbStatus('offline');
      }
    });
  };

  useEffect(refresh, []);
  useEffect(() => {
    if (adminOpen) isAdmin().then(setAdmin);
  }, [adminOpen]);

  const def =
    EVENTS.find((e) => e.id === state.activeEventId) ??
    EVENTS.find((e) => e.id === todayDuelId()) ??
    EVENTS[0];

  const rows = useMemo<CalcRow[]>(() => {
    if (!scoring) return [];
    const ruleById = new Map(scoring.rules.map((r) => [r.id, r]));
    return scoring.eventRules
      .filter((er) => er.event_id === def.id)
      .map((er) => {
        const rule = ruleById.get(er.rule_id);
        if (!rule) return null;
        return {
          rule,
          coeff: rule.points * er.multiplier,
          quantity: state.quantities[def.id]?.[er.rule_id] ?? '',
        };
      })
      .filter((x): x is CalcRow => x !== null);
  }, [scoring, def.id, state.quantities]);

  const linkedCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const er of scoring?.eventRules ?? []) {
      counts[er.event_id] = (counts[er.event_id] ?? 0) + 1;
    }
    return counts;
  }, [scoring]);

  const setQuantity = (ruleId: string, value: string) =>
    setState((s) => ({
      ...s,
      quantities: { ...s.quantities, [def.id]: { ...s.quantities[def.id], [ruleId]: value } },
    }));

  const resetValues = () =>
    setState((s) => ({ ...s, quantities: { ...s.quantities, [def.id]: {} } }));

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
        <div className="brand">
          <img className="mascot" src={`${import.meta.env.BASE_URL}mascot.png`} alt="" />
          <h1>{t('appTitle', state.lang)}</h1>
        </div>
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
          <button className="btn btn-admin" onClick={() => setAdminOpen(true)}>
            {t('adminBtn', state.lang)}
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
        <EventList
          events={EVENTS}
          activeId={def.id}
          lang={state.lang}
          linkedCounts={linkedCounts}
          onSelect={selectEvent}
        />
        <main className="content">
          <CalculatorCard
            def={def}
            rows={rows}
            lang={state.lang}
            dbStatus={dbStatus}
            onQuantity={setQuantity}
            onResetValues={resetValues}
          />
        </main>
      </div>
      {adminOpen && (
        <AdminPanel
          scoring={scoring}
          lang={state.lang}
          isAdmin={admin}
          onClose={() => setAdminOpen(false)}
          onSaved={refresh}
          onSessionChange={setAdmin}
        />
      )}
    </div>
  );
}
