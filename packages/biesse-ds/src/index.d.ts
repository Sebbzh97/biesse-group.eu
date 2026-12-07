import type { CSSProperties, ReactNode, MouseEventHandler, FocusEventHandler, ChangeEventHandler, SVGProps } from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'solar'
  | 'solar-ghost'
  | 'inverse';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
  style?: CSSProperties;
  [key: string]: unknown;
}
export function Button(props: ButtonProps): JSX.Element;

export type CardVariant = 'default' | 'muted' | 'dark' | 'outline';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';
export type CardShadow = 'none' | 'sm' | 'md' | 'lg' | 'xl';
export type CardAccent = 'navy' | 'solar' | 'green' | (string & {});

export interface CardProps {
  children?: ReactNode;
  variant?: CardVariant;
  padding?: CardPadding;
  shadow?: CardShadow;
  accent?: CardAccent;
  interactive?: boolean;
  onClick?: MouseEventHandler<HTMLDivElement>;
  style?: CSSProperties;
  [key: string]: unknown;
}
export function Card(props: CardProps): JSX.Element;

export type BadgeVariant =
  | 'neutral'
  | 'primary'
  | 'solar'
  | 'success'
  | 'warning'
  | 'error'
  | 'navy-solid'
  | 'solar-solid'
  | 'green-solid';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps {
  children?: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  uppercase?: boolean;
  style?: CSSProperties;
  [key: string]: unknown;
}
export function Badge(props: BadgeProps): JSX.Element;

export type TagVariant = 'default' | 'solar' | 'green' | 'neutral';

export interface TagProps {
  children?: ReactNode;
  variant?: TagVariant;
  onRemove?: () => void;
  style?: CSSProperties;
  [key: string]: unknown;
}
export function Tag(props: TagProps): JSX.Element;

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps {
  label?: ReactNode;
  type?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onFocus?: FocusEventHandler<HTMLInputElement>;
  error?: ReactNode;
  helper?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
  size?: InputSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  style?: CSSProperties;
  inputStyle?: CSSProperties;
  [key: string]: unknown;
}
export function Input(props: InputProps): JSX.Element;

export interface BiesseMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
  title?: string;
}
export function BiesseMark(props: BiesseMarkProps): JSX.Element;

export interface BiesseLogoProps extends SVGProps<SVGSVGElement> {
  height?: number;
  inverse?: boolean;
  title?: string;
}
export function BiesseLogo(props: BiesseLogoProps): JSX.Element;
