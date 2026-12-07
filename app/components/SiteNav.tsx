'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { LangSwitcher } from './LangSwitcher';
import { COMPANY } from '../lib/site-data';
import { useI18n } from '../lib/i18n/LanguageProvider';
import { splitLocale } from '../lib/i18n/config';
import type { SiteContent } from '../lib/i18n/content';

type NavItem = SiteContent['nav']['links'][number];

function DesktopNavItem({ link, active }: { link: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasMenu = !!link.sections?.length;

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  // Piccolo ritardo in chiusura per non "perdere" il menu spostando il mouse.
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <li
      style={{ position: 'relative' }}
      onMouseEnter={hasMenu ? openMenu : undefined}
      onMouseLeave={hasMenu ? scheduleClose : undefined}
      onBlur={
        hasMenu
          ? (e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
            }
          : undefined
      }
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)' }}>
        <Link
          href={link.href}
          aria-haspopup={hasMenu || undefined}
          aria-expanded={hasMenu ? open : undefined}
          onFocus={hasMenu ? openMenu : undefined}
          style={{
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--weight-medium)',
            color: active ? 'var(--text-heading)' : 'var(--text-tertiary)',
            textDecoration: 'none',
            paddingBottom: '4px',
            borderBottom: active ? '2px solid var(--color-primary)' : '2px solid transparent',
            whiteSpace: 'nowrap',
            transition: 'color 0.15s ease',
          }}
        >
          {link.label}
        </Link>
        {hasMenu && (
          <ChevronDown
            size={14}
            aria-hidden
            style={{
              color: 'var(--text-tertiary)',
              transform: open ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.15s ease',
            }}
          />
        )}
      </span>

      {hasMenu && open && (
        <ul
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            left: 0,
            minWidth: 240,
            listStyle: 'none',
            margin: 0,
            padding: 'var(--space-2)',
            background: '#ffffff',
            border: '1px solid var(--border-subtle)',
            boxShadow: '0 12px 32px rgba(0,20,40,0.14)',
            zIndex: 60,
          }}
        >
          {link.sections!.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                onClick={() => setOpen(false)}
                style={{
                  display: 'block',
                  padding: 'var(--space-2) var(--space-3)',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { c, lang } = useI18n();
  const links = c.nav.links;

  /* Gli href del dizionario sono già localizzati (/it/..., /en/...), ma il
     confronto avviene sui percorsi SENZA prefisso: così l'evidenziazione
     funziona identica nelle due lingue e ignora eventuali anchor. */
  const isActive = (href: string) => {
    const current = splitLocale(pathname).path;
    const target = splitLocale(href.split('#')[0]).path;
    return target === '/' ? current === '/' : current.startsWith(target);
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: '#ffffff',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <nav
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          height: 'var(--nav-height)',
          padding: '0 var(--section-px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-6)',
        }}
      >
        <Link href={`/${lang}`} aria-label={c.nav.homeAria} style={{ display: 'flex', flexShrink: 0 }}>
          <BrandLogo height={34} priority />
        </Link>

        <ul
          className="biesse-nav-links"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-6)',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
        >
          {links.map((l) => (
            <DesktopNavItem key={l.href} link={l} active={isActive(l.href)} />
          ))}
        </ul>

        <div className="biesse-nav-actions" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)', flexShrink: 0 }}>
          <a
            href={`mailto:${COMPANY.email}`}
            className="biesse-nav-email"
            style={{
              fontSize: 'var(--text-xs)',
              fontWeight: 'var(--weight-bold)',
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase',
              color: 'var(--text-heading)',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            {COMPANY.email}
          </a>
          <div className="biesse-nav-lang">
            <LangSwitcher />
          </div>
        </div>

        <button
          type="button"
          className="biesse-nav-toggle"
          aria-label={open ? c.nav.closeMenu : c.nav.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          style={{
            display: 'none',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 5,
            width: 40,
            height: 40,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: 8,
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{ display: 'block', height: 2, width: '100%', background: 'var(--text-heading)', borderRadius: 2 }}
            />
          ))}
        </button>
      </nav>

      {open && (
        <ul
          className="biesse-nav-mobile"
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 'var(--space-3) var(--section-px) var(--space-5)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-1)',
            borderTop: '1px solid var(--border-subtle)',
            background: '#ffffff',
          }}
        >
          {/* Selettore lingua in cima: il menu aperto supera i 1200px di
              altezza, quindi in fondo sarebbe raggiungibile solo scorrendo
              tutte le voci. */}
          <li
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              paddingBottom: 'var(--space-2)',
              marginBottom: 'var(--space-2)',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <LangSwitcher />
          </li>

          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{
                    display: 'block',
                    padding: 'var(--space-3) 0',
                    fontSize: 'var(--text-base)',
                    fontWeight: active ? 'var(--weight-semibold)' : 'var(--weight-medium)',
                    color: active ? 'var(--text-brand)' : 'var(--text-heading)',
                    textDecoration: 'none',
                  }}
                >
                  {l.label}
                </Link>
                {l.sections?.length ? (
                  <ul style={{ listStyle: 'none', margin: '0 0 var(--space-2)', padding: '0 0 0 var(--space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
                    {l.sections.map((s) => (
                      <li key={s.href}>
                        <Link
                          href={s.href}
                          onClick={() => setOpen(false)}
                          style={{
                            display: 'block',
                            padding: 'var(--space-2) 0',
                            fontSize: 'var(--text-sm)',
                            color: 'var(--text-tertiary)',
                            textDecoration: 'none',
                          }}
                        >
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}

          <li style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <a
              href={`mailto:${COMPANY.email}`}
              onClick={() => setOpen(false)}
              style={{
                fontSize: 'var(--text-xs)',
                fontWeight: 'var(--weight-bold)',
                letterSpacing: 'var(--tracking-wide)',
                textTransform: 'uppercase',
                color: 'var(--text-heading)',
                textDecoration: 'none',
              }}
            >
              {COMPANY.email}
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
