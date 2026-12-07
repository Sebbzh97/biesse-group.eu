'use client';

import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { COMPANY } from '../lib/site-data';
import { useI18n } from '../lib/i18n/LanguageProvider';

const labelStyle: React.CSSProperties = {
  fontSize: 'var(--type-label-size)',
  fontWeight: 'var(--type-label-weight)',
  letterSpacing: 'var(--type-label-tracking)',
  textTransform: 'uppercase',
  color: 'rgba(255,255,255,0.6)',
  marginBottom: 'var(--space-4)',
};

export function SiteFooter() {
  const { c } = useI18n();
  const f = c.footer;
  const columns = f.columns;
  const sedi = f.sedi;
  return (
    <footer style={{ background: 'var(--surface-dark-footer)' }}>
      {/* Light footer cap: the social commitment remains visible without
          competing with the main page content or the footer navigation. */}
      <div className="biesse-footer-social-cap">
        <div className="biesse-footer-social-inner">
          <div className="biesse-footer-social-logo">
            <BrandLogo height={38} />
          </div>

          <section
            className="biesse-footer-social-story"
            aria-labelledby="footer-social-title"
          >
            <div className="biesse-footer-social-heading">
              <span className="biesse-footer-social-eyebrow">
                {f.social.eyebrow}
              </span>
              <h2 id="footer-social-title">{f.social.title}</h2>
            </div>

            <div className="biesse-footer-social-copy">
              <p>{f.social.intro}</p>
              <p>{f.social.body}</p>
              <p className="biesse-footer-social-closing">{f.social.closing}</p>
              <a
                href={f.social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${f.social.cta} — nichaonlus.org`}
              >
                {f.social.cta}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </section>
        </div>
      </div>

      <div
        style={{
          color: 'rgba(255,255,255,0.75)',
          padding: 'var(--space-16) var(--section-px) var(--space-10)',
        }}
      >
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 'var(--gap-2xl)',
            }}
          >
            {columns.map((col) => (
              <div key={col.title}>
                <div style={labelStyle}>{col.title}</div>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.75)', textDecoration: 'none' }}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 'var(--gap-2xl)',
              marginTop: 'var(--space-16)',
              paddingTop: 'var(--space-10)',
              borderTop: '1px solid var(--border-on-dark)',
            }}
          >
            {sedi.map((s) => (
              <div key={s.label}>
                <div style={labelStyle}>{s.label}</div>
                {s.lines.map((line) => (
                  <div key={line} style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-loose)' }}>
                    {line}
                  </div>
                ))}
                {s.isHead ? (
                  <a href={`mailto:${COMPANY.email}`} className="biesse-footer-email" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent)' }}>
                    {COMPANY.email}
                  </a>
                ) : null}
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 'var(--space-4)',
              marginTop: 'var(--space-16)',
              fontSize: 'var(--text-xs)',
              color: 'rgba(255,255,255,0.6)',
            }}
          >
            <span>© {new Date().getFullYear()} {COMPANY.legalName} · P.IVA {COMPANY.piva}</span>
            <a
              href="https://www.potastudio.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={f.madeByAria}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                color: 'rgba(255,255,255,0.6)',
                textDecoration: 'none',
              }}
            >
              <span>{f.madeBy}</span>
              <img
                src="/pota-studio-logo.png"
                alt="Pota Studio"
                width={44}
                height={17}
                style={{ height: '17px', width: 'auto', filter: 'brightness(0) invert(1)', opacity: 0.75 }}
              />
            </a>
            <span style={{ display: 'flex', gap: 'var(--space-6)' }}>
              <a href="#" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>{f.privacy}</a>
              <a href="#" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>{f.cookie}</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
