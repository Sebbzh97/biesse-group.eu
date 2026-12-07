'use client';

import { Mail, Phone } from 'lucide-react';
import { PageHero, Section } from '@/app/components/Section';
import { Eyebrow } from '@/app/components/Eyebrow';
import { COMPANY } from '@/app/lib/site-data';
import { useI18n } from '@/app/lib/i18n/LanguageProvider';

export function ContattiContent() {
  const { c } = useI18n();
  const p = c.contattiPage;
  return (
    <>
      <PageHero eyebrow={p.heroEyebrow} title={<>{p.heroTitle}</>} lead={p.heroLead} />

      <Section tone="light">
        <div style={{ maxWidth: '640px' }}>
          {/* Contatti diretti */}
          <div>
            <Eyebrow>{p.directLabel}</Eyebrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', margin: 'var(--space-6) 0 var(--space-10)' }}>
              <a href={`mailto:${COMPANY.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-lg)', color: 'var(--text-brand)', textDecoration: 'none' }}>
                <Mail size={20} style={{ color: 'var(--color-accent)' }} /> {COMPANY.email}
              </a>
              <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-lg)', color: 'var(--text-primary)', textDecoration: 'none' }}>
                <Phone size={20} style={{ color: 'var(--color-accent)' }} /> {COMPANY.phone}
              </a>
            </div>

            <Eyebrow>{p.sediLabel}</Eyebrow>
            <ul style={{ listStyle: 'none', margin: 'var(--space-6) 0 0', padding: 0 }}>
              {p.sedi.map((s) => (
                <li
                  key={s.city}
                  style={{
                    padding: 'var(--space-5) 0',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)', color: 'var(--text-brand)', marginBottom: 'var(--space-2)' }}>
                    {s.role}
                  </div>
                  <div style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-heading)' }}>{s.address}</div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginTop: 'var(--space-1)' }}>{s.note}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
