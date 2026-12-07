import React from 'react';

/**
 * Compact status or feature label.
 * Use for feature callouts ("Zero Banche", "Made in Italy"),
 * installation status, promotional labels, and product tags.
 */
export interface BadgeProps {
  /**
   * Visual variant.
   * - `"solar"` — amber tint; premium/promo labels
   * - `"primary"` — navy tint; informational tags
   * - `"success"` — green tint; positive status
   * - `"navy-solid"` / `"solar-solid"` / `"green-solid"` — filled, high contrast
   */
  variant?: 'neutral' | 'primary' | 'solar' | 'success' | 'warning' | 'error' | 'navy-solid' | 'solar-solid' | 'green-solid';
  size?: 'sm' | 'md' | 'lg';
  /** Prepends a small colored dot before the text */
  dot?: boolean;
  /** Renders text in uppercase with expanded letter-spacing */
  uppercase?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export function Badge(props: BadgeProps): React.ReactElement;
