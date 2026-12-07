import React from 'react';

/**
 * Biesse Group surface container for grouped content.
 *
 * Use `accent` to add a colored top border (feature/differentiator cards).
 * Use `variant="dark"` for cards on dark navy backgrounds.
 * Set `interactive` for clickable cards (hover lift animation).
 *
 * @startingPoint section="Components" subtitle="Card — content surface" viewport="700x340"
 */
export interface CardProps {
  /**
   * Base visual style.
   * - `"default"` — white bg, subtle border + shadow.
   * - `"muted"` — light navy-tinted bg, no shadow.
   * - `"dark"` — navy-800 bg; for use inside dark sections.
   * - `"outline"` — white bg with thicker navy-200 border.
   */
  variant?: 'default' | 'muted' | 'dark' | 'outline';
  /** Inner padding scale */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  /** Drop shadow depth */
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  /**
   * Adds a 3px colored top border accent.
   * Use `"solar"` for feature cards, `"navy"` for primary info, `"green"` for eco/success.
   */
  accent?: 'navy' | 'solar' | 'green';
  /** Adds hover lift + shadow transition on mouse over */
  interactive?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export function Card(props: CardProps): React.ReactElement;
