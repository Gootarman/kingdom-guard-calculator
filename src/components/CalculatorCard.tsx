import type { EventDef } from '../data/events';
import { t } from '../i18n';
import { formatNumber, rowPoints, totalPoints } from '../lib/calc';
import type { Lang, Row } from '../types';

interface Props {
  def: EventDef;
  rows: Row[];
  lang: Lang;
  onAddRow: () => void;
  onRemoveRow: (rowId: string) => void;
  onUpdateRow: (rowId: string, patch: Partial<Row>) => void;
  onResetValues: () => void;
}

export function CalculatorCard({
  def,
  rows,
  lang,
  onAddRow,
  onRemoveRow,
  onUpdateRow,
  onResetValues,
}: Props) {
  const total = totalPoints(rows);
  const hasCoeffs = rows.some((r) => r.coeff.trim() !== '');

  return (
    <section className="calc-card">
      <div className="calc-head">
        <h2>
          <span className="event-icon">{def.icon}</span> {def.name[lang]}
        </h2>
        <button className="btn" onClick={onResetValues}>
          {t('resetValues', lang)}
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="empty">{t('emptyRows', lang)}</p>
      ) : (
        <>
          {!hasCoeffs && <p className="hint">{t('coeffHint', lang)}</p>}
          <div className="table-wrap">
            <table className="calc-table">
              <thead>
                <tr>
                  <th>{t('rowLabel', lang)}</th>
                  <th>{t('colValue', lang)}</th>
                  <th>{t('colCoeff', lang)}</th>
                  <th>{t('colPoints', lang)}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const res = rowPoints(r.value, r.coeff);
                  return (
                    <tr key={r.id} className={res.invalid ? 'invalid' : ''}>
                      <td>
                        <input
                          className="label-input"
                          value={r.labelCustom ?? r.label?.[lang] ?? ''}
                          onChange={(e) => onUpdateRow(r.id, { labelCustom: e.target.value })}
                        />
                      </td>
                      <td>
                        <input
                          inputMode="decimal"
                          value={r.value}
                          placeholder="0"
                          onChange={(e) => onUpdateRow(r.id, { value: e.target.value })}
                        />
                      </td>
                      <td>
                        <input
                          inputMode="decimal"
                          value={r.coeff}
                          placeholder="0"
                          onChange={(e) => onUpdateRow(r.id, { coeff: e.target.value })}
                        />
                      </td>
                      <td className="points">{formatNumber(res.points, lang)}</td>
                      <td>
                        <button
                          className="btn-remove"
                          title={t('removeRow', lang)}
                          onClick={() => onRemoveRow(r.id)}
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      <div className="calc-foot">
        <button className="btn" onClick={onAddRow}>
          {t('addRow', lang)}
        </button>
        <div className="total">
          <span className="total-label">{t('total', lang)}</span>
          <span className="total-value">{formatNumber(total, lang)}</span>
        </div>
      </div>
      <p className="hint">{t('invalidHint', lang)}</p>
    </section>
  );
}
