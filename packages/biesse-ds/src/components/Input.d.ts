import React from 'react';

/**
 * Biesse Group text input with optional label, helper text, and icon slots.
 * Supports focus ring, error state, and disabled state.
 * Use for contact forms, quote request forms, and any data entry.
 */
export interface InputProps {
  /** Field label shown above the input */
  label?: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'password' | 'search' | 'url' | 'date';
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  /** Error message — shown below in red and highlights border */
  error?: string;
  /** Helper text — shown below in gray when no error */
  helper?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
  /** Icon node shown on the left inside the field */
  leadingIcon?: React.ReactNode;
  /** Icon node shown on the right inside the field */
  trailingIcon?: React.ReactNode;
  style?: React.CSSProperties;
  inputStyle?: React.CSSProperties;
}

export function Input(props: InputProps): React.ReactElement;
