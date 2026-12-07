'use client';

import React from 'react';

const BADGE_VARIANTS = {
  neutral:      { bg: '#EAECF0',  fg: '#374054',  border: '#D5D9E0' },
  primary:      { bg: '#EBF1F9',  fg: '#1B3A78',  border: '#D1DCEF' },
  solar:        { bg: '#FFF7E8',  fg: '#B05E00',  border: '#FFEFC8' },
  success:      { bg: '#EDFDF4',  fg: '#0D7A47',  border: '#D5FAE8' },
  warning:      { bg: '#FEF3C7',  fg: '#92400E',  border: '#FDE68A' },
  error:        { bg: '#FEE2E2',  fg: '#991B1B',  border: '#FECACA' },
  'navy-solid': { bg: '#1B3A78',  fg: '#FFFFFF',  border: 'transparent' },
  'solar-solid':{ bg: '#F59500',  fg: '#FFFFFF',  border: 'transparent' },
  'green-solid':{ bg: '#10A060',  fg: '#FFFFFF',  border: 'transparent' },
};

const BADGE_SIZES = {
  sm: { fontSize: '10px', padding: '0 7px',  borderRadius: '4px', height: '20px' },
  md: { fontSize: '12px', padding: '0 10px', borderRadius: '5px', height: '24px' },
  lg: { fontSize: '14px', padding: '0 13px', borderRadius: '6px', height: '28px' },
};

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  uppercase = false,
  style: extra,
  ...rest
}) {
  const v = BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral;
  const s = BADGE_SIZES[size] || BADGE_SIZES.md;
  const dotSize = size === 'sm' ? '5px' : '6px';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: dot ? '5px' : 0,
        height: s.height,
        padding: s.padding,
        fontSize: s.fontSize,
        fontWeight: 600,
        fontFamily: 'var(--font-body, "Neue Haas Grotesk", "Helvetica Neue", system-ui, sans-serif)',
        letterSpacing: uppercase ? '0.07em' : '0.01em',
        textTransform: uppercase ? 'uppercase' : 'none',
        lineHeight: 1,
        background: v.bg,
        color: v.fg,
        border: `1px solid ${v.border}`,
        borderRadius: s.borderRadius,
        whiteSpace: 'nowrap',
        flexShrink: 0,
        ...extra,
      }}
      {...rest}
    >
      {dot && (
        <span
          style={{
            width: dotSize,
            height: dotSize,
            borderRadius: '50%',
            background: v.fg,
            flexShrink: 0,
          }}
        />
      )}
      {children}
    </span>
  );
}
