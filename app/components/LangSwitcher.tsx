'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '../lib/i18n/LanguageProvider';
import { LOCALE_COOKIE, swapLocale, type Lang } from '../lib/i18n/config';

function ItalyFlag() {
  return (
    <svg width="20" height="14" viewBox="0 0 60 42" aria-hidden="true" focusable="false" style={{ display: 'block', borderRadius: 2 }}>
      <rect width="20" height="42" x="0" fill="#009246" />
      <rect width="20" height="42" x="20" fill="#ffffff" />
      <rect width="20" height="42" x="40" fill="#ce2b37" />
    </svg>
  );
}

function UkFlag() {
  return (
    <svg width="20" height="14" viewBox="0 0 60 30" aria-hidden="true" focusable="false" style={{ display: 'block', borderRadius: 2 }}>
      <clipPath id="uk-flag-clip">
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <clipPath id="uk-flag-diag">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <g clipPath="url(#uk-flag-clip)">
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-flag-diag)" stroke="#c8102e" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#ffffff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
      </g>
    </svg>
  );
}

export function LangSwitcher() {
  const { lang, c } = useI18n();
  const pathname = usePathname();

  /* Ricorda la scelta per le visite future a `/`: il middleware legge
     questo cookie (il localStorage di prima era invisibile al server). */
  const remember = (value: Lang) => {
    document.cookie = `${LOCALE_COOKIE}=${value};path=/;max-age=31536000;samesite=lax`;
  };

  const option = (value: Lang, flag: React.ReactNode, label: string, code: string) => {
    const active = lang === value;

    const style: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      padding: 'var(--space-1) var(--space-2)',
      background: active ? 'var(--surface-tint)' : 'transparent',
      border: `1px solid ${active ? 'var(--color-primary)' : 'transparent'}`,
      cursor: active ? 'default' : 'pointer',
      font: 'inherit',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--tracking-wide)',
      color: active ? 'var(--text-heading)' : 'var(--text-tertiary)',
      opacity: active ? 1 : 0.7,
      textDecoration: 'none',
      transition: 'opacity 0.15s ease, color 0.15s ease',
    };

    const body = (
      <>
        {flag}
        <span>{code}</span>
      </>
    );

    /* La lingua attiva è stato corrente, non un link. */
    if (active) {
      return (
        <span aria-current="true" aria-label={label} title={label} style={style}>
          {body}
        </span>
      );
    }

    /* L'altra lingua è un vero link alla STESSA pagina con l'altro
       prefisso: l'URL cambia e resta indicizzabile/crawlabile. */
    return (
      <Link
        href={swapLocale(pathname, value)}
        hrefLang={value}
        onClick={() => remember(value)}
        aria-label={label}
        title={label}
        style={style}
      >
        {body}
      </Link>
    );
  };

  return (
    <div
      role="group"
      aria-label={c.langSwitcher.groupLabel}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', flexShrink: 0 }}
    >
      {option('it', <ItalyFlag />, c.langSwitcher.it, 'IT')}
      {option('en', <UkFlag />, c.langSwitcher.en, 'EN')}
    </div>
  );
}
