'use client';

import { FileText, ArrowRight } from 'lucide-react';
import { PageHero, Section, SectionHead } from '@/app/components/Section';
import { useI18n } from '@/app/lib/i18n/LanguageProvider';
import { COMPANY } from '@/app/lib/site-data';

export function InvestorRelationsContent() {
  const { c } = useI18n();
  const p = c.investorPage;

  return (
    <>
      <PageHero eyebrow={p.heroEyebrow} title={<>{p.heroTitle}</>} lead={p.intro} />

      {/* Investment thesis */}
      <Section tone="tint" id="perche-investire">
        <SectionHead eyebrow={p.thesisEyebrow} title={p.thesisTitle} />
        <div
          style={{
            display: 'grid',
            gap: 'var(--space-6)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          }}
        >
          {p.thesis.map((item, i) => (
            <div key={item.title} style={{ paddingTop: 'var(--space-5)', borderTop: '2px solid var(--color-primary)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-heading)', margin: 'var(--space-2) 0 var(--space-3)' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: 'var(--text-base)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)', margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Green Bond */}
      <Section tone="dark" id="green-bond">
        <SectionHead tone="dark" eyebrow={p.greenBondEyebrow} title={p.greenBondTitle} />
        <div
          style={{
            display: 'grid',
            gap: 'var(--space-6)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          {p.greenBonds.map((b) => (
            <div
              key={b.emission}
              style={{
                background: b.active ? 'var(--color-forest-700)' : 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                padding: 'var(--space-8)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-3)',
              }}
            >
              <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)', color: 'rgba(255,255,255,0.7)' }}>
                {b.emission}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-4xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-inverse)' }}>
                {b.rate}
              </span>
              <span style={{ fontSize: 'var(--text-base)', color: 'var(--text-inverse)' }}>{b.amount}</span>
              <span style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.7)' }}>
                {b.date} · {b.status}
              </span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'var(--space-10)' }}>
          <h3
            style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--weight-bold)',
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.7)',
              margin: '0 0 var(--space-4)',
            }}
          >
            {p.greenBondDocumentsTitle}
          </h3>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {p.greenBondDocuments.map((document) => (
              <li key={document.file}>
                <a
                  href={document.file}
                  download
                  aria-label={document.aria}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-4)',
                    padding: 'var(--space-4) 0',
                    borderTop: '1px solid rgba(255,255,255,0.16)',
                    color: 'var(--text-inverse)',
                    textDecoration: 'none',
                  }}
                >
                  <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--weight-medium)' }}>
                    {document.title}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)', flexShrink: 0, fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.7)' }}>
                    {document.date}
                    <FileText size={17} aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Bilanci e note integrative */}
      <Section tone="light" id="bilanci">
        <SectionHead eyebrow={p.bilanciEyebrow} title={p.bilanciTitle} />
        {p.bilanci.map((group) => (
          <div key={group.year} style={{ marginBottom: 'var(--space-10)' }}>
            <h3
              style={{
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--weight-bold)',
                letterSpacing: 'var(--tracking-wide)',
                textTransform: 'uppercase',
                color: 'var(--text-tertiary)',
                margin: '0 0 var(--space-5)',
              }}
            >
              {p.bilanciYearLabel(group.year)}
            </h3>
            <div style={{ display: 'grid', gap: 'var(--space-4)', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
              {group.entities.map((e) => (
                <div
                  key={e.entity}
                  style={{
                    border: '1px solid var(--border-subtle)',
                    padding: 'var(--space-5)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-3)',
                  }}
                >
                  <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-heading)' }}>
                    {e.entity}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
                    <a
                      href={e.bilancio}
                      download
                      aria-label={p.bilancioAria(group.year, e.entity)}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-brand)', textDecoration: 'none' }}
                    >
                      <FileText size={15} aria-hidden />
                      {p.bilancio}
                    </a>
                    <a
                      href={e.nota}
                      download
                      aria-label={p.notaAria(group.year, e.entity)}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-brand)', textDecoration: 'none' }}
                    >
                      <FileText size={15} aria-hidden />
                      {p.nota}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Section>

      {/* Comunicati ufficiali */}
      <Section tone="tint" id="comunicati">
        <SectionHead eyebrow={p.comunicatiEyebrow} title={p.comunicatiTitle} />
        {p.comunicati.map((group) => (
          <div key={group.year} style={{ marginBottom: 'var(--space-8)' }}>
            <h3
              style={{
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--weight-bold)',
                letterSpacing: 'var(--tracking-wide)',
                textTransform: 'uppercase',
                color: 'var(--text-tertiary)',
                margin: '0 0 var(--space-4)',
              }}
            >
              {group.year}
            </h3>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {group.items.map((it) => (
                <li key={it.file}>
                  <a
                    href={it.file}
                    download
                    aria-label={p.comunicatoAria(it.period, group.year)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 'var(--space-4)',
                      padding: 'var(--space-4) 0',
                      borderTop: '1px solid var(--border-subtle)',
                      color: 'var(--text-heading)',
                      textDecoration: 'none',
                    }}
                  >
                    <span style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--weight-medium)' }}>
                      {p.comunicatoTitle(it.period, group.year)}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                      {it.date}
                      <FileText size={15} aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      {/* Contatti IR */}
      <Section tone="dark" id="contatti-ir">
        <SectionHead tone="dark" eyebrow={p.irContactsEyebrow} title={p.irContactsTitle} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-10)' }}>
          <div>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 'var(--space-2)' }}>
              {p.emailLabel}
            </div>
            <a
              href={`mailto:${COMPANY.email}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-lg)', color: 'var(--text-inverse)', textDecoration: 'none' }}
            >
              {COMPANY.email}
              <ArrowRight size={16} aria-hidden />
            </a>
          </div>
          <div>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 'var(--space-2)' }}>
              {p.refLabel}
            </div>
            <span style={{ fontSize: 'var(--text-lg)', color: 'var(--text-inverse)' }}>{COMPANY.founder}</span>
          </div>
        </div>
      </Section>
    </>
  );
}
