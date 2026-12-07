'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Eyebrow } from './Eyebrow';
import { useI18n } from '../lib/i18n/LanguageProvider';

export function ChiSiamo() {
  const { c } = useI18n();
  const s = c.chiSiamoHome;
  const links = s.quickAccess;
  return (
    <section style={{ background: 'var(--surface-bg)', padding: 'var(--section-py) var(--section-px)' }}>
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'var(--gap-2xl)',
          alignItems: 'start',
        }}
      >
        <div>
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2
            style={{
              fontFamily: 'var(--type-h2-family)',
              fontSize: 'var(--type-h2-size)',
              fontWeight: 'var(--type-h2-weight)',
              lineHeight: 'var(--type-h2-leading)',
              color: 'var(--text-heading)',
              margin: 'var(--space-5) 0 var(--space-6)',
            }}
          >
            {s.titleLine1}
            <br />
            {s.titleLine2}
          </h2>
          <p
            style={{
              fontSize: 'var(--text-lg)',
              lineHeight: 'var(--leading-relaxed)',
              color: 'var(--text-secondary)',
              maxWidth: '52ch',
              margin: '0 0 var(--space-5)',
            }}
          >
            {s.paragraph}
          </p>
          <p style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-tertiary)', margin: 0 }}>
            {s.founderNote}
          </p>
        </div>

        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-4)',
                  padding: 'var(--space-5) 0',
                  borderTop: '1px solid var(--border-subtle)',
                  textDecoration: 'none',
                }}
              >
                <span>
                  <span
                    style={{
                      display: 'block',
                      fontSize: 'var(--text-lg)',
                      fontWeight: 'var(--weight-semibold)',
                      color: 'var(--text-brand)',
                      marginBottom: 'var(--space-1)',
                    }}
                  >
                    {l.title}
                  </span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                    {l.desc}
                  </span>
                </span>
                <ArrowRight size={20} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
