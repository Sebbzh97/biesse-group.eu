'use client';

import { PageHero, Section, SectionHead } from '@/app/components/Section';
import { useI18n } from '@/app/lib/i18n/LanguageProvider';

export function SostenibilitaContent() {
  const { c } = useI18n();
  const s = c.sostenibilitaPage;
  return (
    <>
      <PageHero eyebrow={s.heroEyebrow} title={<>{s.heroTitle}</>} lead={s.heroLead} />

      {/* Impatto */}
      <Section tone="tint" id="impatto">
        <SectionHead eyebrow={s.impactEyebrow} title={s.impactTitle} />
        <div
          style={{
            display: 'grid',
            gap: 'var(--space-6)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          }}
        >
          {s.impact.map((m) => (
            <div
              key={m.label}
              style={{
                background: 'var(--surface-bg)',
                border: '1px solid var(--border-tint)',
                padding: 'var(--space-8) var(--space-6)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-2)' }}>
                <span style={{ fontSize: 'var(--text-5xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-heading)', lineHeight: 1 }}>
                  {m.value}
                </span>
                {m.unit ? (
                  <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-brand-accent)' }}>
                    {m.unit}
                  </span>
                ) : null}
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', margin: 'var(--space-3) 0 0', lineHeight: 'var(--leading-relaxed)' }}>
                {m.label}
              </p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', margin: 'var(--space-6) 0 0' }}>
          {s.impactFootnote}
        </p>
      </Section>

      {/* ESG */}
      <Section tone="light" id="esg">
        <SectionHead eyebrow={s.esgEyebrow} title={s.esgTitle} lead={s.esgLead} />
        <div style={{ display: 'grid', gap: 'var(--space-6)', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {s.esg.map((p, i) => (
            <div key={p.title} style={{ paddingTop: 'var(--space-5)', borderTop: '2px solid var(--color-success)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-heading)', margin: 'var(--space-2) 0 var(--space-3)' }}>
                {p.title}
              </h3>
              <p style={{ fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)', margin: 0 }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
