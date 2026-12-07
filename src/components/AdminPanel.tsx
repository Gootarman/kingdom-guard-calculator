import { useEffect, useState } from 'react';
import { EVENTS } from '../data/events';
import { t } from '../i18n';
import { deleteRule, setEventRules, signIn, signOut, upsertRule } from '../lib/db';
import type { Lang, Rule, ScoringData } from '../types';

interface Props {
  scoring: ScoringData | null;
  lang: Lang;
  isAdmin: boolean;
  onClose: () => void;
  onSaved: () => void;
  onSessionChange: (signedIn: boolean) => void;
}

export function AdminPanel({ scoring, lang, isAdmin, onClose, onSaved, onSessionChange }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [eventId, setEventId] = useState(EVENTS[0].id);
  const [links, setLinks] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!scoring) return;
    const map: Record<string, string> = {};
    for (const er of scoring.eventRules) {
      if (er.event_id === eventId) map[er.rule_id] = String(er.multiplier);
    }
    setLinks(map);
  }, [eventId, scoring]);

  const flash = (err: string | null) => {
    setError(err);
    if (!err) {
      setOk(true);
      window.setTimeout(() => setOk(false), 1500);
    }
  };

  const doSignIn = async () => {
    setBusy(true);
    const err = await signIn(email, password);
    setBusy(false);
    if (err) setError(err);
    else onSessionChange(true);
  };

  const doSignOut = async () => {
    await signOut();
    onSessionChange(false);
  };

  const saveRule = async (rule: Partial<Rule> & { id?: string }) => {
    setBusy(true);
    flash(await upsertRule(rule));
    setBusy(false);
    if (!error) onSaved();
  };

  const removeRule = async (id: string) => {
    setBusy(true);
    flash(await deleteRule(id));
    setBusy(false);
    if (!error) onSaved();
  };

  const saveLinks = async () => {
    setBusy(true);
    const entries = Object.entries(links).map(([rule_id, m]) => ({
      rule_id,
      multiplier: Number(m.replace(',', '.')) || 1,
    }));
    flash(await setEventRules(eventId, entries));
    setBusy(false);
    if (!error) onSaved();
  };

  return (
    <div className="admin-overlay" onClick={onClose}>
      <div className="admin-panel" onClick={(e) => e.stopPropagation()}>
        <div className="admin-head">
          <h2>{t('adminTitle', lang)}</h2>
          <div className="admin-head-actions">
            {ok && <span className="saved-ok">{t('savedOk', lang)}</span>}
            {isAdmin && (
              <button className="btn" onClick={doSignOut}>
                {t('signOut', lang)}
              </button>
            )}
            <button className="btn" onClick={onClose}>
              {t('close', lang)}
            </button>
          </div>
        </div>

        {!isAdmin ? (
          <div className="login-box">
            <h3>{t('loginTitle', lang)}</h3>
            <input
              type="email"
              placeholder={t('email', lang)}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder={t('password', lang)}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && doSignIn()}
            />
            <button className="btn btn-primary" disabled={busy} onClick={doSignIn}>
              {t('signIn', lang)}
            </button>
            {error && <p className="form-error">{error}</p>}
          </div>
        ) : (
          <>
            <h3>{t('rulesTitle', lang)}</h3>
            <div className="table-wrap">
              <table className="calc-table admin-rules">
                <thead>
                  <tr>
                    <th>{t('colIcon', lang)}</th>
                    <th>{t('colKind', lang)}</th>
                    <th>{t('colNameRu', lang)}</th>
                    <th>{t('colNameEn', lang)}</th>
                    <th>{t('colUnit', lang)}</th>
                    <th>{t('colPointsPer', lang)}</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {(scoring?.rules ?? []).map((rule) => (
                    <RuleRow key={rule.id} rule={rule} lang={lang} busy={busy} onSave={saveRule} onDelete={removeRule} />
                  ))}
                  <NewRuleRow lang={lang} busy={busy} onSave={saveRule} />
                </tbody>
              </table>
            </div>

            <h3>{t('linkTitle', lang)}</h3>
            <p className="hint">{t('linkHint', lang)}</p>
            <select className="event-select" value={eventId} onChange={(e) => setEventId(e.target.value)}>
              {EVENTS.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.icon} {ev.name[lang]}
                </option>
              ))}
            </select>
            <ul className="link-list">
              {(scoring?.rules ?? []).map((rule) => (
                <li key={rule.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={rule.id in links}
                      onChange={(e) =>
                        setLinks((prev) => {
                          const next = { ...prev };
                          if (e.target.checked) next[rule.id] = '1';
                          else delete next[rule.id];
                          return next;
                        })
                      }
                    />
                    <span>
                      {lang === 'ru' ? rule.name_ru : rule.name_en} ({rule.unit})
                    </span>
                  </label>
                  {rule.id in links && (
                    <input
                      className="mult-input"
                      inputMode="decimal"
                      value={links[rule.id]}
                      title={t('multiplier', lang)}
                      onChange={(e) => setLinks((prev) => ({ ...prev, [rule.id]: e.target.value }))}
                    />
                  )}
                </li>
              ))}
            </ul>
            <button className="btn btn-primary" disabled={busy} onClick={saveLinks}>
              {t('saveLinks', lang)}
            </button>
            {error && <p className="form-error">{error}</p>}
          </>
        )}
      </div>
    </div>
  );
}

interface RowProps {
  rule: Partial<Rule> & { id?: string };
  lang: Lang;
  busy: boolean;
  onSave: (rule: Partial<Rule> & { id?: string }) => void;
  onDelete?: (id: string) => void;
}

function RuleRow({ rule, lang, busy, onSave, onDelete }: RowProps) {
  const [draft, setDraft] = useState<Partial<Rule> & { id?: string }>(rule);
  const patch = (p: Partial<Rule>) => setDraft((d) => ({ ...d, ...p }));

  return (
    <tr>
      <td>
        <input
          className="icon-input"
          placeholder="🎴"
          value={draft.icon ?? ''}
          onChange={(e) => patch({ icon: e.target.value })}
        />
      </td>
      <td>
        <select value={draft.kind ?? 'action'} onChange={(e) => patch({ kind: e.target.value as Rule['kind'] })}>
          <option value="action">{t('kindAction', lang)}</option>
          <option value="item">{t('kindItem', lang)}</option>
        </select>
      </td>
      <td>
        <input value={draft.name_ru ?? ''} onChange={(e) => patch({ name_ru: e.target.value })} />
      </td>
      <td>
        <input value={draft.name_en ?? ''} onChange={(e) => patch({ name_en: e.target.value })} />
      </td>
      <td>
        <input className="unit-input" value={draft.unit ?? ''} onChange={(e) => patch({ unit: e.target.value })} />
      </td>
      <td>
        <input
          className="unit-input"
          inputMode="decimal"
          value={String(draft.points ?? 0)}
          onChange={(e) => patch({ points: Number(e.target.value.replace(',', '.')) || 0 })}
        />
      </td>
      <td className="admin-row-actions">
        <button className="btn" disabled={busy} onClick={() => onSave(draft)}>
          {t('save', lang)}
        </button>
        {onDelete && draft.id && (
          <button className="btn-remove" disabled={busy} onClick={() => onDelete(draft.id!)}>
            {t('remove', lang)}
          </button>
        )}
      </td>
    </tr>
  );
}

function NewRuleRow({ lang, busy, onSave }: { lang: Lang; busy: boolean; onSave: RowProps['onSave'] }) {
  return (
    <RuleRow
      rule={{ kind: 'action', name_ru: '', name_en: '', unit: 'шт', points: 0, icon: '' }}
      lang={lang}
      busy={busy}
      onSave={onSave}
    />
  );
}
