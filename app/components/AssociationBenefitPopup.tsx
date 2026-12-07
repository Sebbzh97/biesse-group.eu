'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/app/lib/i18n/LanguageProvider';

const ASSOCIATIONS = [
  {
    name: 'Confindustria Bergamo',
    logo: '/images/logo-confindustria-bergamo.png',
    logoWidth: 252,
    logoHeight: 90,
    lightBackground: false,
    url: 'https://www.confindustriabergamo.it/aree-di-interesse/convenzioni/elenco/prodotti-e-servizi-aziendali/elettra-3-srl',
  },
  {
    name: 'Confindustria Centro Nord Sardegna',
    logo: '/images/logo-confindustria-centro-nord-sardegna.png',
    logoWidth: 530,
    logoHeight: 150,
    lightBackground: true,
    url: 'https://www.confindustriacentronordsardegna.it/convenzione/energia-ed-efficienza-energetica/notizia/13438/convenzione-confindustria-centro-nord-sardegna',
  },
  {
    name: 'Confindustria Salerno',
    logo: '/images/logo-confindustria-salerno.png',
    logoWidth: 120,
    logoHeight: 116,
    lightBackground: true,
    url: 'https://www.confindustria.sa.it/convenzioni-elettra-3-srl-gruppo-biesse-vantaggi-per-gli-associati-confindustria-salerno-modalita-di-utilizzo/',
  },
  {
    name: 'Confindustria Sardegna Meridionale',
    logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo%20%281%29-kpLG2YiGcrSfTifkBxDQBz2bXlB69c.png',
    logoWidth: 330,
    logoHeight: 109,
    lightBackground: true,
    url: '/documents/convenzione-confindustria-sardegna-meridionale.pdf',
  },
] as const;

export function AssociationBenefitPopup() {
  const { lang } = useI18n();
  const [open, setOpen] = useState(true);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const firstLink = linkRefs.current[0];
      const lastLink = linkRefs.current.at(-1);

      if (!event.shiftKey && document.activeElement === lastLink) {
        event.preventDefault();
        closeRef.current?.focus();
      } else if (event.shiftKey && document.activeElement === closeRef.current) {
        event.preventDefault();
        lastLink?.focus();
      } else if (!event.shiftKey && document.activeElement === closeRef.current) {
        event.preventDefault();
        firstLink?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open]);

  if (!open) return null;

  const copy =
    lang === 'it'
      ? {
          dialog: 'Convenzioni Elettra 3 per gli associati Confindustria',
          eyebrow: 'Vantaggi per gli associati',
          text: 'Dilazione dei pagamenti per l’impianto fotovoltaico chiavi in mano fino a 72 mesi',
          action: 'Scopri la convenzione',
          pdfAction: 'Apri locandina PDF',
          close: 'Chiudi il popup',
          link: (name: string) => `Scopri la convenzione Elettra 3 per gli associati ${name}`,
        }
      : {
          dialog: 'Elettra 3 agreements for Confindustria members',
          eyebrow: 'Benefits for members',
          text: 'Instalment payments for a turnkey photovoltaic system for up to 72 months',
          action: 'Discover the agreement',
          pdfAction: 'Open PDF leaflet',
          close: 'Close popup',
          link: (name: string) => `Discover the Elettra 3 agreement for ${name} members`,
        };

  return (
    <div
      className="association-popup-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={copy.dialog}
    >
      <div className="association-popup-stack">
        {ASSOCIATIONS.map((association, index) => (
          <div className="association-popup-panel" key={association.name}>
            <a
              ref={(element) => {
                linkRefs.current[index] = element;
              }}
              className="association-popup-link"
              href={association.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${association.url.endsWith('.pdf') ? `${copy.pdfAction} — ${association.name}` : copy.link(association.name)} (${lang === 'it' ? 'si apre in una nuova scheda' : 'opens in a new tab'})`}
              type={association.url.endsWith('.pdf') ? 'application/pdf' : undefined}
            >
              <span className="association-popup-brands">
                <span
                  className={`association-popup-brand association-popup-brand-confindustria${association.lightBackground ? ' association-popup-brand-light' : ''}`}
                >
                  <Image
                    src={association.logo}
                    alt={association.name}
                    width={association.logoWidth}
                    height={association.logoHeight}
                    unoptimized={association.logo.startsWith('https://')}
                    priority
                  />
                </span>
              </span>

              <span className="association-popup-copy">
                <span className="association-popup-eyebrow">{copy.eyebrow}</span>
                <span className="association-popup-text">{copy.text}</span>
                <span className="association-popup-action">
                  {association.url.endsWith('.pdf') ? copy.pdfAction : copy.action}
                  <span aria-hidden="true">↗</span>
                </span>
              </span>
            </a>
          </div>
        ))}

        <button
          ref={closeRef}
          type="button"
          className="association-popup-close"
          onClick={() => setOpen(false)}
          aria-label={copy.close}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>
  );
}
