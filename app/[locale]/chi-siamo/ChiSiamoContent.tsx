'use client';

import { PageHero, Section, SectionHead } from '@/app/components/Section';
import { Gruppo } from '@/app/components/Gruppo';
import { useI18n } from '@/app/lib/i18n/LanguageProvider';

export function ChiSiamoContent() {
  const { c } = useI18n();
  const p = c.chiSiamoPage;
  return (
    <>
      <PageHero eyebrow={p.heroEyebrow} title={p.heroTitle} lead={p.heroLead} />

      {/* Founder / philosophy */}
      <Section tone="light">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--gap-2xl)',
            alignItems: 'start',
          }}
        >
          <SectionHead eyebrow={p.founderEyebrow} title={p.founderTitle} />
          <div>
            <p style={{ fontSize: 'var(--text-lg)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)', margin: '0 0 var(--space-5)' }}>
              {p.founderP1}
            </p>
            <p style={{ fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)', margin: 0 }}>
              {p.founderP2}
            </p>
          </div>
        </div>
      </Section>

      {/* Group structure - reuse Gruppo */}
      <Gruppo id="struttura" />

      {/* Governance */}
      <Section tone="tint" id="governance">
        <SectionHead eyebrow={p.governanceEyebrow} title={p.governanceTitle} lead={p.governanceLead} />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--gap-lg)',
          }}
        >
          {p.governance.map((g) => (
            <article
              key={g.name}
              style={{
                background: 'var(--surface-bg)',
                border: '1px solid var(--border-subtle)',
                padding: 'var(--space-7)',
              }}
            >
              <div
                style={{
                  fontSize: 'var(--text-2xs)',
                  fontWeight: 'var(--weight-semibold)',
                  letterSpacing: 'var(--tracking-caps)',
                  textTransform: 'uppercase',
                  color: 'var(--text-brand)',
                  marginBottom: 'var(--space-4)',
                }}
              >
                {g.role}
              </div>
              <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-heading)', margin: '0 0 var(--space-2)' }}>
                {g.name}
              </h3>
              {g.detail && (
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-4)' }}>{g.detail}</div>
              )}
              <p style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)', margin: 0 }}>
                {g.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Certifications */}
      <Section tone="light" id="certificazioni">
        <SectionHead eyebrow={p.certEyebrow} title={p.certTitle} />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {p.certifications.map((cert, i) => (
            <div
              key={cert.name}
              style={{
                padding: 'var(--space-8) var(--space-7)',
                borderLeft: i === 0 ? 'none' : '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  fontSize: 'var(--text-2xs)',
                  fontWeight: 'var(--weight-semibold)',
                  letterSpacing: 'var(--tracking-caps)',
                  textTransform: 'uppercase',
                  color: 'var(--text-brand-accent)',
                  marginBottom: 'var(--space-4)',
                }}
              >
                {cert.tag}
              </div>
              <h3 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-heading)', margin: '0 0 var(--space-2)' }}>
                {cert.name}
              </h3>
              <p style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)', margin: cert.file ? '0 0 var(--space-4)' : 0 }}>
                {cert.detail}
              </p>
              {cert.file && (
                <a
                  href={cert.file}
                  download
                  aria-label={cert.fileAria}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'var(--space-2)',
                    marginTop: 'auto',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 'var(--weight-semibold)',
                    color: 'var(--text-brand)',
                    textDecoration: 'none',
                  }}
                >
                  {p.certDownloadLabel}
                  <span aria-hidden="true">↓</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Sedi */}
      <Section tone="dark" id="sedi">
        <SectionHead eyebrow={p.sediEyebrow} title={p.sediTitle} tone="dark" />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'var(--gap-xl)',
          }}
        >
          {p.sedi.map((s) => (
            <div key={s.city} style={{ borderTop: '2px solid var(--color-primary)', paddingTop: 'var(--space-5)' }}>
              <div
                style={{
                  fontSize: 'var(--type-label-size)',
                  fontWeight: 'var(--type-label-weight)',
                  letterSpacing: 'var(--type-label-tracking)',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.55)',
                  marginBottom: 'var(--space-3)',
                }}
              >
                {s.role}
              </div>
              <h3 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-inverse)', margin: '0 0 var(--space-2)' }}>
                {s.city}
              </h3>
              <p style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', color: 'rgba(255,255,255,0.7)', margin: 0 }}>
                {s.address}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
