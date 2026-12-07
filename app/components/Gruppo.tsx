'use client';

import { Eyebrow } from './Eyebrow';
import { useI18n } from '../lib/i18n/LanguageProvider';

export function Gruppo({ id }: { id?: string }) {
  const { c } = useI18n();
  const g = c.gruppo;
  const entities = g.entities;
  return (
    <section id={id} style={{ background: 'var(--surface-bg)', padding: 'var(--section-py) var(--section-px)', scrollMarginTop: 'var(--nav-height)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--gap-2xl)',
            alignItems: 'end',
            marginBottom: 'var(--space-12)',
          }}
        >
          <div>
            <Eyebrow>{g.eyebrow}</Eyebrow>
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
              {g.title}
            </h2>
          </div>
          <p
            style={{
              fontSize: 'var(--text-base)',
              lineHeight: 'var(--leading-relaxed)',
              color: 'var(--text-secondary)',
              maxWidth: '40ch',
              margin: 0,
            }}
          >
            {g.lead}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {entities.map((e, i) => (
            <article
              key={e.name}
              style={{
                background: e.featured ? 'var(--surface-dark)' : 'var(--surface-bg)',
                color: e.featured ? 'var(--text-inverse)' : 'var(--text-primary)',
                padding: 'var(--space-8) var(--space-7)',
                borderLeft: i === 0 ? 'none' : '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  fontSize: 'var(--text-2xs)',
                  fontWeight: 'var(--weight-semibold)',
                  letterSpacing: 'var(--tracking-caps)',
                  textTransform: 'uppercase',
                  color: e.featured ? 'rgba(255,255,255,0.6)' : 'var(--text-tertiary)',
                  marginBottom: 'var(--space-5)',
                  minHeight: '2.4em',
                }}
              >
                {e.eyebrow}
              </div>
              <h3
                style={{
                  fontSize: 'var(--text-lg)',
                  fontWeight: 'var(--weight-bold)',
                  color: e.featured ? 'var(--text-inverse)' : 'var(--text-heading)',
                  margin: '0 0 var(--space-4)',
                }}
              >
                {e.name}
              </h3>
              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  lineHeight: 'var(--leading-relaxed)',
                  color: e.featured ? 'rgba(255,255,255,0.78)' : 'var(--text-secondary)',
                  margin: 0,
                }}
              >
                {e.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
