import React from 'react';

/* ============================================================
   Biesse Group — Logo & Mark
   Vector markup mirrored from assets/logo/biesse-logo.svg and
   assets/logo/biesse-mark.svg (navy #1B3A78 + solar #F59500).
   ============================================================ */

export function BiesseMark({ size = 40, title = 'Biesse Group', ...rest }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      {...rest}
    >
      <circle cx="24" cy="24" r="24" fill="#1B3A78" />
      <rect x="21.5" y="3" width="5" height="9" rx="2.5" fill="#F59500" />
      <rect x="21.5" y="36" width="5" height="9" rx="2.5" fill="#F59500" />
      <rect x="3" y="21.5" width="9" height="5" rx="2.5" fill="#F59500" />
      <rect x="36" y="21.5" width="9" height="5" rx="2.5" fill="#F59500" />
      <rect x="32.5" y="6.5" width="4" height="7.5" rx="2" fill="#F59500" transform="rotate(45 34.5 10.25)" />
      <rect x="11.5" y="6.5" width="4" height="7.5" rx="2" fill="#F59500" transform="rotate(-45 13.5 10.25)" />
      <rect x="32.5" y="34" width="4" height="7.5" rx="2" fill="#F59500" transform="rotate(-45 34.5 37.75)" />
      <rect x="11.5" y="34" width="4" height="7.5" rx="2" fill="#F59500" transform="rotate(45 13.5 37.75)" />
      <circle cx="24" cy="24" r="11" fill="#F59500" />
      <circle cx="24" cy="24" r="7" fill="#1B3A78" />
      <circle cx="24" cy="24" r="3.5" fill="#F59500" />
    </svg>
  );
}

export function BiesseLogo({ height = 40, inverse = false, title = 'Biesse Group', ...rest }) {
  const wordmark = inverse ? '#FFFFFF' : '#1B3A78';
  const subFill = inverse ? '#C2ECFB' : '#6E7A92';
  return (
    <svg
      viewBox="0 0 220 48"
      height={height}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      {...rest}
    >
      <circle cx="24" cy="24" r="24" fill="#1B3A78" />
      <rect x="21.5" y="3" width="5" height="9" rx="2.5" fill="#F59500" />
      <rect x="21.5" y="36" width="5" height="9" rx="2.5" fill="#F59500" />
      <rect x="3" y="21.5" width="9" height="5" rx="2.5" fill="#F59500" />
      <rect x="36" y="21.5" width="9" height="5" rx="2.5" fill="#F59500" />
      <rect x="32.5" y="6.5" width="4" height="7.5" rx="2" fill="#F59500" transform="rotate(45 34.5 10.25)" />
      <rect x="11.5" y="6.5" width="4" height="7.5" rx="2" fill="#F59500" transform="rotate(-45 13.5 10.25)" />
      <rect x="32.5" y="34" width="4" height="7.5" rx="2" fill="#F59500" transform="rotate(-45 34.5 37.75)" />
      <rect x="11.5" y="34" width="4" height="7.5" rx="2" fill="#F59500" transform="rotate(45 13.5 37.75)" />
      <circle cx="24" cy="24" r="11" fill="#F59500" />
      <circle cx="24" cy="24" r="7" fill="#1B3A78" />
      <circle cx="24" cy="24" r="3.5" fill="#F59500" />
      <text x="60" y="23" fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif" fontWeight="800" fontSize="23" fill={wordmark} letterSpacing="0.8">BIESSE</text>
      <text x="61" y="38" fontFamily="'Barlow Condensed', 'Arial Narrow', sans-serif" fontWeight="400" fontSize="13" fill={subFill} letterSpacing="5">GROUP</text>
    </svg>
  );
}
