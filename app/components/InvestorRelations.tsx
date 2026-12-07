'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Eyebrow } from './Eyebrow';
import { useI18n } from '../lib/i18n/LanguageProvider';
import { localePath } from '../lib/i18n/config';

export function InvestorRelations() {
  const { c, lang } = useI18n();
  const ir = c.investorHome;
  const bonds = ir.bonds;
  const irVisible = c.irVisible;
  return (
    <section
      style={{
        background: 'var(--surface-dark-footer)',
        color: 'var(--text-inverse)',
        padding: 'var(--section-py) var(--section-px)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 'var(--gap-2xl)',
          alignItems: 'start',
        }}
      >
        {/* Left column */}
        <div>
          <Eyebrow tone="dark">{ir.eyebrow}</Eyebrow>
          <h2
            style={{
              fontFamily: 'var(--type-h2-family)',
              fontSize: 'var(--type-h2-size)',
              fontWeight: 'var(--type-h2-weight)',
              lineHeight: 'var(--type-h2-leading)',
              color: 'var(--text-inverse)',
              margin: 'var(--space-5) 0 var(--space-6)',
            }}
          >
            {ir.title}
          </h2>
          <blockquote
            style={{
              fontFamily: 'var(--font-accent)',
              fontStyle: 'italic',
              fontSize: 'var(--text-lg)',
              lineHeight: 'var(--leading-relaxed)',
              color: 'rgba(255,255,255,0.7)',
              borderLeft: '2px solid var(--color-accent)',
              paddingLeft: 'var(--space-5)',
              margin: '0 0 var(--space-10)',
              maxWidth: '46ch',
            }}
          >
            {ir.quote}
          </blockquote>

          <div style={{ fontSize: 'var(--type-label-size)', fontWeight: 'var(--type-label-weight)', letterSpacing: 'var(--type-label-tracking)', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 'var(--space-5)' }}>
            {ir.greenBondLabel}
          </div>
          {bonds.map((b) => (
            <div
              key={b.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--space-4)',
                padding: 'var(--space-4) 0',
                borderTop: '1px solid var(--border-on-dark)',
              }}
            >
              <span style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.82)' }}>{b.label}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 'var(--weight-bold)', color: 'var(--color-accent)' }}>{b.rate}</span>
                <span
                  style={{
                    fontSize: 'var(--text-xs)',
                    fontWeight: 'var(--weight-semibold)',
                    color: b.active ? 'var(--color-accent)' : 'rgba(255,255,255,0.5)',
                    minWidth: '7ch',
                    textAlign: 'right',
                  }}
                >
                  {b.status}
                </span>
              </span>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div>
          <div style={{ fontSize: 'var(--type-label-size)', fontWeight: 'var(--type-label-weight)', letterSpacing: 'var(--type-label-tracking)', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 'var(--space-2)' }}>
            {ir.sectionsLabel}
          </div>
          <ul style={{ listStyle: 'none', margin: '0 0 var(--space-10)', padding: 0 }}>
            {irVisible.map((s) => (
              <li key={s.href}>
                <Link
                  href={localePath(lang, `/investor-relations${s.href}`)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-4)',
                    padding: 'var(--space-4) 0',
                    borderTop: '1px solid var(--border-on-dark)',
                    textDecoration: 'none',
                  }}
                >
                  <span>
                    <span style={{ display: 'block', fontSize: 'var(--text-base)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-inverse)', marginBottom: 'var(--space-1)' }}>
                      {s.title}
                    </span>
                    <span style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.5)' }}>{s.desc}</span>
                  </span>
                  <ArrowRight size={18} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
