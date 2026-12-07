'use client';

import React from 'react';

const INPUT_SIZES = {
  sm: { height: '36px', fontSize: '13px', px: '12px' },
  md: { height: '44px', fontSize: '15px', px: '14px' },
  lg: { height: '52px', fontSize: '17px', px: '16px' },
};

export function Input({
  label,
  type = 'text',
  placeholder,
  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus: onFocusProp,
  error,
  helper,
  disabled = false,
  required = false,
  id,
  name,
  size = 'md',
  leadingIcon,
  trailingIcon,
  style: containerStyle,
  inputStyle,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const inputId = id || (name ? `input-${name}` : undefined);
  const s = INPUT_SIZES[size] || INPUT_SIZES.md;

  const borderColor = error
    ? '#DC2626'
    : focused
    ? '#1B3A78'
    : '#D5D9E0';

  const boxShadow = focused && !error
    ? '0 0 0 3px rgba(27,58,120,0.12)'
    : focused && error
    ? '0 0 0 3px rgba(220,38,38,0.12)'
    : 'none';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', ...containerStyle }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontSize: '13px',
            fontWeight: 500,
            fontFamily: 'var(--font-body, "Neue Haas Grotesk", "Helvetica Neue", system-ui, sans-serif)',
            color: error ? '#DC2626' : '#0F2040',
            letterSpacing: '0.01em',
            cursor: disabled ? 'default' : 'pointer',
          }}
        >
          {label}
          {required && <span style={{ color: '#DC2626', marginLeft: '3px' }}>*</span>}
        </label>
      )}

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {leadingIcon && (
          <span
            style={{
              position: 'absolute',
              left: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '100%',
              color: focused ? '#1B3A78' : '#8F9AB0',
              pointerEvents: 'none',
              transition: 'color 0.15s ease',
            }}
          >
            {leadingIcon}
          </span>
        )}

        <input
          id={inputId}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          disabled={disabled}
          required={required}
          style={{
            width: '100%',
            height: s.height,
            fontSize: s.fontSize,
            fontFamily: 'var(--font-body, "Neue Haas Grotesk", "Helvetica Neue", system-ui, sans-serif)',
            fontWeight: 400,
            color: disabled ? '#8F9AB0' : '#0F2040',
            background: disabled ? '#F5F6F8' : '#FFFFFF',
            border: `1.5px solid ${borderColor}`,
            borderRadius: '8px',
            paddingLeft: leadingIcon ? '40px' : s.px,
            paddingRight: trailingIcon ? '40px' : s.px,
            outline: 'none',
            boxShadow,
            transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
            cursor: disabled ? 'not-allowed' : 'text',
            boxSizing: 'border-box',
            ...inputStyle,
          }}
          onFocus={(e) => { setFocused(true); onFocusProp && onFocusProp(e); }}
          onBlur={(e) => { setFocused(false); onBlur && onBlur(e); }}
          {...rest}
        />

        {trailingIcon && (
          <span
            style={{
              position: 'absolute',
              right: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '100%',
              color: '#8F9AB0',
              pointerEvents: 'none',
            }}
          >
            {trailingIcon}
          </span>
        )}
      </div>

      {(error || helper) && (
        <span
          style={{
            fontSize: '12px',
            fontFamily: 'var(--font-body, "Neue Haas Grotesk", "Helvetica Neue", system-ui, sans-serif)',
            color: error ? '#DC2626' : '#6E7A92',
            lineHeight: 1.4,
          }}
        >
          {error || helper}
        </span>
      )}
    </div>
  );
}
