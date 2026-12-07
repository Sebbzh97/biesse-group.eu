import React from 'react';

/**
 * Biesse Group primary action element.
 *
 * Use `variant="solar"` for hero-level CTAs ("Richiedi preventivo gratuito").
 * Use `variant="primary"` for standard page actions.
 * Use `variant="secondary"` or `"ghost"` for cancel / low-emphasis actions.
 * Use `variant="inverse"` on dark navy backgrounds.
 *
 * @startingPoint section="Components" subtitle="Button — all variants and sizes" viewport="700x280"
 */
export interface ButtonProps {
  /**
   * Visual variant.
   * - `"solar"` — Solar gold; use for primary CTAs on dark/light backgrounds.
   * - `"primary"` — Navy fill; standard action.
   * - `"secondary"` — Navy outline; secondary action.
   * - `"ghost"` — Transparent; low-emphasis action.
   * - `"solar-ghost"` — Transparent solar; in-context solar emphasis.
   * - `"inverse"` — White fill; for dark navy backgrounds.
   */
  variant?: 'primary' | 'secondary' | 'ghost' | 'solar' | 'solar-ghost' | 'inverse';
  /** Size scale */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Disabled state */
  disabled?: boolean;
  /** Stretch to full container width */
  fullWidth?: boolean;
  /** React node rendered as a leading or trailing icon */
  icon?: React.ReactNode;
  /** Position of the icon relative to label text */
  iconPosition?: 'left' | 'right';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export function Button(props: ButtonProps): React.ReactElement;
