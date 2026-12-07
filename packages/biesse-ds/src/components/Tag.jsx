'use client';

import React from 'react';

const TAG_VARIANTS = {
  default: { bg: '#EBF1F9', fg: '#1B3A78', border: '#D1DCEF' },
  solar:   { bg: '#FFF7E8', fg: '#B05E00', border: '#FFEFC8' },
  green:   { bg: '#EDFDF4', fg: '#0D7A47', border: '#D5FAE8' },
  neutral: { bg: '#EAECF0', fg: '#374054', border: '#D5D9E0' },
};

export function Tag({
  children,
  variant = 'default',
  onRemove,
  style: extra,
  ...rest
}) {
  const [removeHovered, setRemoveHovered] = React.useState(false);
  const v = TAG_VARIANTS[variant] || TAG_VARIANTS.default;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: onRemove ? '5px 8px 5px 12px' : '5px 12px',
        fontSize: '13px',
        fontWeight: 500,
        fontFamily: 'var(--font-body, "Neue Haas Grotesk", "Helvetica Neue", system-ui, sans-serif)',
        lineHeight: 1.2,
        background: v.bg,
        color: v.fg,
        border: `1px solid ${v.border}`,
        borderRadius: '9999px',
        whiteSpace: 'nowrap',
        flexShrink: 0,
        ...extra,
      }}
      {...rest}
    >
      {children}
      {onRemove && (
        <button
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          onMouseEnter={() => setRemoveHovered(true)}
          onMouseLeave={() => setRemoveHovered(false)}
          aria-label="Rimuovi"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '18px',
            height: '18px',
            padding: 0,
            background: removeHovered ? v.fg : 'transparent',
            border: 'none',
            borderRadius: '50%',
            color: removeHovered ? v.bg : v.fg,
            cursor: 'pointer',
            fontSize: '13px',
            lineHeight: 1,
            opacity: removeHovered ? 1 : 0.55,
            transition: 'background 0.12s ease, opacity 0.12s ease',
            flexShrink: 0,
          }}
        >
          ×
        </button>
      )}
    </span>
  );
}
