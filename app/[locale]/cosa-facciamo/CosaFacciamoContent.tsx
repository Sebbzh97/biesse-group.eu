'use client';

import { Card } from '@biesse/ds';
import { PageHero, Section, SectionHead } from '@/app/components/Section';
import { ConfrontoTable } from '@/app/components/ConfrontoTable';
import { useI18n } from '@/app/lib/i18n/LanguageProvider';
import { SERVICES } from '@/app/lib/site-data';

export function CosaFacciamoContent() {
  const { c } = useI18n();
  const p = c.cosaFacciamoPage;
  const services = c.services;
  return (
    <>
      <PageHero eyebrow={p.heroEyebrow} title={<>{p.heroTitle}</>} lead={p.heroLead} />

      {/* Servizi dettaglio */}
      <Section tone="tint">
        <SectionHead eyebrow={p.servicesEyebrow} title={p.servicesTitle} lead={p.servicesLead} />
        <div
          style={{
            display: 'grid',
            gap: 'var(--space-6)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          }}
        >
          {services.map((s, i) => (
            <div key={s.n} id={SERVICES[i].anchor} style={{ scrollMarginTop: 'var(--nav-height)', display: 'flex' }}>
              <Card padding="lg" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', width: '100%' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 'var(--weight-bold)',
                    color: 'var(--text-brand)',
                  }}
                >
                  {s.n}
                </span>
                <h3
                  style={{
                    fontSize: 'var(--text-xl)',
                    fontWeight: 'var(--weight-semibold)',
                    color: 'var(--text-heading)',
                    margin: 0,
                  }}
                >
                  {s.title}
                </h3>
                <p style={{ fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)', margin: 0 }}>
                  {s.desc}
                </p>
              </Card>
            </div>
          ))}
        </div>
      </Section>

      {/* Il vantaggio per la tua azienda */}
      <Section tone="light" id="vantaggi">
        <SectionHead eyebrow={p.vantaggiEyebrow} title={p.vantaggiTitle} lead={p.vantaggiLead} />
        <div
          style={{
            display: 'grid',
            gap: 'var(--space-6)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          {p.vantaggi.map((v, i) => (
            <div key={v.title} style={{ paddingTop: 'var(--space-5)', borderTop: '2px solid var(--color-success)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-heading)', margin: 'var(--space-2) 0 var(--space-3)' }}>
                {v.title}
              </h3>
              <p style={{ fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)', margin: 0 }}>
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Confronto tra soluzioni */}
      <Section tone="tint" id="confronto">
        <SectionHead eyebrow={p.confrontoEyebrow} title={p.confrontoTitle} lead={p.confrontoLead} />
        <ConfrontoTable />
      </Section>

      {/* Processo */}
      <Section tone="light">
        <SectionHead eyebrow={p.processEyebrow} title={p.processTitle} />
        {/* Step numbers use --text-brand (azure-800) for WCAG AA contrast on light. */}
        <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {p.process.map((step, i) => (
            <li
              key={step.n}
              style={{
                display: 'grid',
                gridTemplateColumns: '4rem 1fr',
                gap: 'var(--space-5)',
                padding: 'var(--space-6) 0',
                borderTop: i === 0 ? 'none' : '1px solid var(--border-subtle)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-lg)',
                  fontWeight: 'var(--weight-bold)',
                  color: 'var(--text-brand)',
                }}
              >
                {step.n}
              </span>
              <div>
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-heading)', margin: '0 0 var(--space-2)' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)', margin: 0, maxWidth: '60ch' }}>
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
