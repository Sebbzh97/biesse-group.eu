import type { CSSProperties, ReactNode } from 'react';
import { Eyebrow } from './Eyebrow';

type Tone = 'light' | 'tint' | 'dark' | 'footer';

const TONE_BG: Record<Tone, string> = {
  light: 'var(--surface-bg)',
  tint: 'var(--surface-tint)',
  dark: 'var(--surface-dark)',
  footer: 'var(--surface-dark-footer)',
};

/** Full-width band with a centered container, matching biesse-group.eu. */
export function Section({
  children,
  tone = 'light',
  id,
  style,
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  style?: CSSProperties;
}) {
  const dark = tone === 'dark' || tone === 'footer';
  return (
    <section
      id={id}
      style={{
        background: TONE_BG[tone],
        color: dark ? 'var(--text-inverse)' : 'var(--text-primary)',
        padding: 'var(--space-24) var(--section-px)',
        scrollMarginTop: 'var(--nav-height)',
        ...style,
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>{children}</div>
    </section>
  );
}

/** Standard section heading block: eyebrow + title + optional lead text. */
export function SectionHead({
  eyebrow,
  title,
  lead,
  tone = 'light',
  align = 'left',
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
}) {
  const dark = tone === 'dark';
  return (
    <div
      style={{
        maxWidth: align === 'center' ? '56ch' : '40ch',
        marginInline: align === 'center' ? 'auto' : undefined,
        textAlign: align,
        marginBottom: 'var(--space-12)',
      }}
    >
      <div style={{ display: 'inline-flex', justifyContent: align === 'center' ? 'center' : 'flex-start' }}>
        <Eyebrow tone={dark ? 'dark' : 'light'}>{eyebrow}</Eyebrow>
      </div>
      <h2
        style={{
          fontSize: 'var(--type-h2-size)',
          fontWeight: 'var(--type-h2-weight)',
          lineHeight: 'var(--type-h2-leading)',
          letterSpacing: 'var(--tracking-tight)',
          color: dark ? 'var(--text-inverse)' : 'var(--text-heading)',
          margin: 'var(--space-4) 0 0',
        }}
      >
        {title}
      </h2>
      {lead ? (
        <p
          style={{
            fontSize: 'var(--text-lg)',
            lineHeight: 'var(--leading-relaxed)',
            color: dark ? 'rgba(255,255,255,0.78)' : 'var(--text-secondary)',
            margin: 'var(--space-5) 0 0',
          }}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** Compact hero band for inner (non-home) pages. */
export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <section
      style={{
        background: 'var(--surface-dark)',
        color: 'var(--text-inverse)',
        padding: 'var(--space-20) var(--section-px) var(--space-16)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
        <Eyebrow tone="dark">{eyebrow}</Eyebrow>
        <h1
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
            fontWeight: 'var(--weight-bold)',
            lineHeight: 'var(--leading-tight)',
            letterSpacing: 'var(--tracking-tight)',
            color: 'var(--text-inverse)',
            margin: 'var(--space-4) 0 0',
            maxWidth: '20ch',
          }}
        >
          {title}
        </h1>
        {lead ? (
          <p
            style={{
              fontSize: 'var(--text-xl)',
              lineHeight: 'var(--leading-relaxed)',
              color: 'rgba(255,255,255,0.78)',
              margin: 'var(--space-6) 0 0',
              maxWidth: '58ch',
            }}
          >
            {lead}
          </p>
        ) : null}
      </div>
    </section>
  );
}
