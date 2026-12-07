'use client';

type EyebrowProps = {
  children: React.ReactNode;
  tone?: 'light' | 'dark';
};

/* Eyebrow label as used across biesse-group.eu:
   a short lime vertical tick + uppercase spaced label.
   On light sections the label is Azzurro Biesse; on dark
   sections it is muted white. */
export function Eyebrow({ children, tone = 'light' }: EyebrowProps) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        fontFamily: 'var(--type-label-family)',
        fontSize: 'var(--type-label-size)',
        fontWeight: 'var(--type-label-weight)',
        letterSpacing: 'var(--type-label-tracking)',
        textTransform: 'uppercase',
        color: tone === 'dark' ? 'rgba(255,255,255,0.72)' : 'var(--color-azure-800)',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 3,
          height: 14,
          background: 'var(--color-accent)',
          display: 'inline-block',
        }}
      />
      {children}
    </div>
  );
}
