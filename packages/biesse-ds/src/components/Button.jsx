'use client';

import React from 'react';

const BTN_SIZES = {
  sm: { padding: '0 14px', fontSize: '13px', gap: '6px', borderRadius: '8px', height: '32px' },
  md: { padding: '0 20px', fontSize: '15px', gap: '8px', borderRadius: '8px', height: '40px' },
  lg: { padding: '0 28px', fontSize: '17px', gap: '9px', borderRadius: '10px', height: '48px' },
  xl: { padding: '0 36px', fontSize: '19px', gap: '10px', borderRadius: '12px', height: '56px' },
};

const BTN_VARIANTS = {
  primary: {
    bg:      '#1B3A78',
    fg:      '#FFFFFF',
    border:  '#1B3A78',
    hoverBg: '#0F2040',
    hoverBorder: '#0F2040',
  },
  secondary: {
    bg:      'transparent',
    fg:      '#1B3A78',
    border:  '#1B3A78',
    hoverBg: '#F5F8FC',
    hoverBorder: '#1B3A78',
  },
  ghost: {
    bg:      'transparent',
    fg:      '#1B3A78',
    border:  'transparent',
    hoverBg: '#F5F8FC',
    hoverBorder: 'transparent',
  },
  solar: {
    bg:      '#F59500',
    fg:      '#FFFFFF',
    border:  '#F59500',
    hoverBg: '#B05E00',
    hoverBorder: '#B05E00',
    shadow:  '0 8px 24px rgba(245,149,0,0.30)',
  },
  'solar-ghost': {
    bg:      'transparent',
    fg:      '#D97800',
    border:  'transparent',
    hoverBg: '#FFF7E8',
    hoverBorder: 'transparent',
  },
  inverse: {
    bg:      '#FFFFFF',
    fg:      '#1B3A78',
    border:  '#FFFFFF',
    hoverBg: '#EBF1F9',
    hoverBorder: '#FFFFFF',
  },
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  icon = null,
  iconPosition = 'left',
  onClick,
  type = 'button',
  style: extraStyle,
  ...rest
}) {
  const [hovered, setHovered] = React.useState(false);

  const s = BTN_SIZES[size] || BTN_SIZES.md;
  const v = BTN_VARIANTS[variant] || BTN_VARIANTS.primary;

  const bg = hovered && !disabled ? v.hoverBg : v.bg;
  const border = hovered && !disabled ? v.hoverBorder : v.border;

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: s.gap,
        padding: s.padding,
        height: s.height,
        fontSize: s.fontSize,
        fontFamily: 'var(--font-body, "Neue Haas Grotesk", "Helvetica Neue", system-ui, sans-serif)',
        fontWeight: 600,
        letterSpacing: '0.01em',
        lineHeight: 1,
        whiteSpace: 'nowrap',
        cursor: disabled ? 'not-allowed' : 'pointer',
        userSelect: 'none',
        borderRadius: s.borderRadius,
        border: `2px solid ${border}`,
        background: bg,
        color: v.fg,
        width: fullWidth ? '100%' : 'auto',
        opacity: disabled ? 0.45 : 1,
        boxShadow: !disabled && variant === 'solar' ? v.shadow : 'none',
        transition: 'background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease',
        textDecoration: 'none',
        outline: 'none',
        flexShrink: 0,
        ...extraStyle,
      }}
      {...rest}
    >
      {icon && iconPosition === 'left' && (
        <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>{icon}</span>
      )}
    </button>
  );
}
