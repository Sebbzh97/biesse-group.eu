import React from 'react';

/**
 * Pill-shaped label for filtering, categorization, and removable selections.
 * Rounder than Badge; use in filter UIs, search keyword lists, and tag groups.
 */
export interface TagProps {
  /** Visual variant */
  variant?: 'default' | 'solar' | 'green' | 'neutral';
  /**
   * If provided, a × dismiss button is appended.
   * Fires this callback when the user removes the tag.
   */
  onRemove?: () => void;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export function Tag(props: TagProps): React.ReactElement;
