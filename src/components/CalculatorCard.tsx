import type { EventDef } from '../data/events';
import { t } from '../i18n';
import { formatNumber, rowPoints, totalPoints } from '../lib/calc';
import type { Lang, Rule } from '../types';

export interface CalcRow {
  rule: Rule;
  /** rule.points * event multiplier */
  coeff: number;
  quantity: string;
}

interface Props {
  def: EventDef;
  rows: CalcRow[];
  lang: Lang;
  dbStatus: 'loading' | 'ok' | 'offline' | 'unconfigured';
  onQuantity: (ruleId: string, value: string) => void;
  onResetValues: () => void;
}

export function CalculatorCard({ def, rows, lang, dbStatus, onQuantity, onResetValues }: Props) {
  const total = totalPoints(rows);
  const emptyMessage =
    dbStatus === 'loading'
      ? t('dbLoading', lang)
      : dbStatus === 'unconfigured'
        ? t('dbUnconfigured', lang)
        : t('noRulesForEvent', lang);

  return (
    <section className="calc-card">
      <div className="calc-head">
        <h2>
          <span className="event-icon">{def.icon}</span> {def.name[lang]}
        </h2>
        {rows.length > 0 && (
          <button className="btn" onClick={onResetValues}>
            {t('resetValues', lang)}
          </button>
        )}
      </div>

      {dbStatus === 'offline' && <p className="hint warn">{t('dbOffline', lang)}</p>}

      {rows.length === 0 ? (
        <p className="empty">{emptyMessage}</p>
      ) : (
        <div className="table-wrap">
          <table className="calc-table">
            <thead>
              <tr>
                <th>{t('colWhat', lang)}</th>
                <th>{t('colPerUnit', lang)}</th>
                <th>{t('colQuantity', lang)}</th>
                <th>{t('colPoints', lang)}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ rule, coeff, quantity }) => {
                const res = rowPoints(quantity, coeff);
                return (
                  <tr key={rule.id} className={res.invalid ? 'invalid' : ''}>
                    <td className="rule-name">
                      {rule.icon &&
                        (rule.icon.startsWith('http') ? (
                          <img className="rule-icon" src={rule.icon} alt="" />
                        ) : (
                          <span className="rule-icon">{rule.icon}</span>
                        ))}
                      {lang === 'ru' ? rule.name_ru : rule.name_en}{' '}
                      <span className="unit">({rule.unit})</span>
                    </td>
                    <td className="per-unit">{formatNumber(coeff, lang)}</td>
                    <td>
                      <input
                        inputMode="decimal"
                        value={quantity}
                        placeholder="0"
                        onChange={(e) => onQuantity(rule.id, e.target.value)}
                      />
                    </td>
                    <td className="points">{formatNumber(res.points, lang)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="calc-foot">
        <span className="hint">{t('invalidHint', lang)}</span>
        <div className="total">
          <span className="total-label">{t('total', lang)}</span>
          <span className="total-value">{formatNumber(total, lang)}</span>
        </div>
      </div>
    </section>
  );
}
