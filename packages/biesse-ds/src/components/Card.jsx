'use client';

import React from 'react';

const CARD_VARIANTS = {
  default: { bg: '#FFFFFF',  border: '1px solid #EAECF0' },
  muted:   { bg: '#F5F8FC',  border: '1px solid transparent' },
  dark:    { bg: '#162D5C',  border: '1px solid #1B3A78' },
  outline: { bg: '#FFFFFF',  border: '2px solid #D1DCEF' },
};

const CARD_SHADOWS = {
  none: 'none',
  sm:   '0 2px 4px rgba(15,32,64,.06)',
  md:   '0 4px 12px rgba(15,32,64,.08), 0 2px 4px rgba(15,32,64,.05)',
  lg:   '0 8px 24px rgba(15,32,64,.10), 0 4px 8px rgba(15,32,64,.06)',
  xl:   '0 16px 48px rgba(15,32,64,.12), 0 8px 16px rgba(15,32,64,.08)',
};

const CARD_PADDING = {
  none: '0',
  sm:   '16px',
  md:   '24px',
  lg:   '32px',
  xl:   '40px',
};

const ACCENT_COLORS = {
  navy:  '#1B3A78',
  solar: '#F59500',
  green: '#10A060',
};

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  shadow = 'md',
  accent,
  interactive = false,
  onClick,
  style: extra,
  ...rest
}) {
  const [hovered, setHovered] = React.useState(false);

  const v = CARD_VARIANTS[variant] || CARD_VARIANTS.default;
  const accentColor = accent ? (ACCENT_COLORS[accent] || accent) : null;

  const computedShadow = hovered && interactive
    ? CARD_SHADOWS.lg
    : CARD_SHADOWS[shadow] || CARD_SHADOWS.none;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => interactive && setHovered(false)}
      style={{
        background: v.bg,
        border: v.border,
        borderRadius: '12px',
        padding: CARD_PADDING[padding] || CARD_PADDING.md,
        boxShadow: computedShadow,
        cursor: interactive ? 'pointer' : 'default',
        transform: hovered && interactive ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
        ...(accentColor ? { borderTop: `3px solid ${accentColor}` } : {}),
        ...extra,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
