'use client';

import type { CSSProperties } from 'react';
import { useI18n } from '../lib/i18n/LanguageProvider';

/* Tabella comparativa "Piano Rateale Diretto vs Altre Soluzioni".
   La prima colonna dati (Biesse) è evidenziata con il verde brand
   del design system (--color-forest-*). Scorre orizzontalmente sotto
   i ~680px senza rompere il layout. Testi da dizionario i18n. */

const HEADER_BG = 'var(--color-deep-navy-800)';
const BIESSE_HEAD_BG = 'var(--color-forest-700)';
const BIESSE_CELL_BG = 'var(--color-forest-100)';
const BIESSE_TEXT = 'var(--color-forest-700)';

const cellBase: CSSProperties = {
  padding: 'var(--space-4) var(--space-5)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--leading-snug)',
  textAlign: 'left',
  verticalAlign: 'middle',
};

export function ConfrontoTable() {
  const { c } = useI18n();
  const cf = c.cosaFacciamoPage.confronto;
  return (
    <figure style={{ margin: 0 }}>
      <div style={{ overflowX: 'auto', border: '1px solid var(--border-subtle)' }}>
        <table
          style={{
            width: '100%',
            minWidth: 680,
            borderCollapse: 'collapse',
            fontFamily: 'var(--font-body)',
          }}
        >
          <caption className="sr-only">{cf.caption}</caption>
          <thead>
            <tr>
              <th
                scope="col"
                style={{
                  ...cellBase,
                  background: HEADER_BG,
                  color: 'var(--text-inverse)',
                  fontWeight: 'var(--weight-bold)',
                  fontSize: 'var(--text-base)',
                }}
              >
                {cf.voce}
              </th>
              {cf.columns.map((col, i) => (
                <th
                  key={col}
                  scope="col"
                  style={{
                    ...cellBase,
                    textAlign: 'center',
                    background: i === 0 ? BIESSE_HEAD_BG : HEADER_BG,
                    color: 'var(--text-inverse)',
                    fontWeight: 'var(--weight-bold)',
                    fontSize: 'var(--text-base)',
                  }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cf.rows.map((row, r) => {
              const zebra = r % 2 === 1 ? 'var(--color-gray-50)' : 'var(--surface-bg)';
              return (
                <tr key={row.voce}>
                  <th
                    scope="row"
                    style={{
                      ...cellBase,
                      background: zebra,
                      color: 'var(--text-heading)',
                      fontWeight: 'var(--weight-semibold)',
                      borderTop: '1px solid var(--border-subtle)',
                    }}
                  >
                    {row.voce}
                  </th>
                  {row.values.map((val, i) => {
                    const isBiesse = i === 0;
                    return (
                      <td
                        key={i}
                        style={{
                          ...cellBase,
                          background: isBiesse ? BIESSE_CELL_BG : zebra,
                          color: isBiesse ? BIESSE_TEXT : 'var(--text-secondary)',
                          fontWeight: isBiesse ? 'var(--weight-bold)' : 'var(--weight-regular)',
                          borderTop: '1px solid var(--border-subtle)',
                        }}
                      >
                        {val}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
