'use client';

import Image from 'next/image';
import { useI18n } from '../lib/i18n/LanguageProvider';

export function Hero() {
  const { c } = useI18n();
  const hero = c.hero;
  const stats = hero.stats;
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '78vh',
        display: 'flex',
        alignItems: 'flex-end',
        color: 'var(--text-inverse)',
        background: 'var(--color-deep-navy-900)',
        overflow: 'hidden',
      }}
    >
      {/* Foto reale di un impianto Biesse Group come sfondo, ottimizzata
          e con priority perché è l'immagine LCP della home */}
      <Image
        src="/lavori/impianto-1.jpg"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        style={{ objectFit: 'cover' }}
      />
      {/* Velatura deep-navy per leggibilità del testo */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(120% 80% at 70% 10%, rgba(0,70,120,0.35) 0%, rgba(0,30,60,0) 55%), linear-gradient(180deg, rgba(0,20,40,0.78) 0%, rgba(0,30,60,0.72) 45%, rgba(0,15,32,0.95) 100%)',
        }}
      />
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: 'var(--space-10) var(--section-px) var(--space-8)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--gap-2xl)',
            alignItems: 'end',
          }}
        >
          <h1
            style={{
              fontFamily: 'var(--type-hero-family)',
              fontWeight: 'var(--type-hero-weight)',
              fontSize: 'clamp(2.75rem, 5vw, 4.25rem)',
              lineHeight: 'var(--type-hero-leading)',
              letterSpacing: 'var(--type-hero-tracking)',
              color: 'var(--text-inverse)',
              margin: 0,
              maxWidth: '14ch',
            }}
          >
            {hero.titleLead}{' '}
            <span style={{ color: 'var(--color-accent)' }}>{hero.titleAccent}</span>
          </h1>

          <div style={{ paddingBottom: 'var(--space-2)' }}>
            <p
              style={{
                fontSize: 'var(--text-lg)',
                lineHeight: 'var(--leading-relaxed)',
                color: 'rgba(255,255,255,0.82)',
                maxWidth: '46ch',
                margin: '0 0 var(--space-6)',
              }}
            >
              {hero.paragraph}
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 0,
            marginTop: 'var(--space-7)',
            borderTop: '1px solid var(--border-on-dark)',
            paddingTop: 'var(--space-5)',
          }}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              style={{
                paddingLeft: i === 0 ? 0 : 'var(--space-6)',
                borderLeft: i === 0 ? 'none' : '1px solid var(--border-on-dark)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-2)' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 'var(--weight-extrabold)',
                    fontSize: 'var(--text-4xl)',
                    lineHeight: 1,
                    color: 'var(--text-inverse)',
                  }}
                >
                  {s.value}
                </span>
                <span
                  style={{
                    fontWeight: 'var(--weight-semibold)',
                    fontSize: 'var(--text-base)',
                    color: 'var(--color-accent)',
                  }}
                >
                  {s.unit}
                </span>
              </div>
              <div
                style={{
                  marginTop: 'var(--space-2)',
                  fontSize: 'var(--text-sm)',
                  color: 'rgba(255,255,255,0.6)',
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
