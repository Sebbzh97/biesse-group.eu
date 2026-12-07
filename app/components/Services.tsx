'use client';

import { Eyebrow } from './Eyebrow';
import { useI18n } from '../lib/i18n/LanguageProvider';

export function Services() {
  const { c } = useI18n();
  const s = c.servicesHome;
  const services = c.services;
  return (
    <section
      style={{
        background: 'var(--surface-tint)',
        padding: 'var(--section-py) var(--section-px)',
      }}
    >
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
              margin: 'var(--space-5) 0 0',
            }}
          >
            {s.titleLine1}
            <br />
            {s.titleLine2}
          </h2>
        </div>

        <div>
          {services.map(({ n, title, desc }) => (
            <div
              key={n}
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                gap: 'var(--space-6)',
                padding: 'var(--space-7) 0',
                borderTop: '1px solid var(--border-tint)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 'var(--weight-bold)',
                  color: 'var(--text-brand)',
                  paddingTop: 'var(--space-1)',
                }}
              >
                {n}
              </span>
              <div>
                <h3
                  style={{
                    fontSize: 'var(--text-xl)',
                    fontWeight: 'var(--weight-semibold)',
                    color: 'var(--text-heading)',
                    margin: '0 0 var(--space-3)',
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: 'var(--text-base)',
                    lineHeight: 'var(--leading-relaxed)',
                    color: 'var(--text-secondary)',
                    margin: 0,
                    maxWidth: '54ch',
                  }}
                >
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
