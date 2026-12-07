'use client';

import { createContext, useContext, useMemo } from 'react';
import type { Lang } from './config';
import { getSiteContent, type SiteContent } from './content';

/* ============================================================
   La lingua NON viene più rilevata qui: arriva dal segmento URL
   ([locale]) risolto lato server e viene passata come prop dal
   layout. Il Context serve solo a rendere lingua e contenuti
   disponibili ai componenti client (nav, footer, switcher) senza
   passare props attraverso tutto l'albero.

   Conseguenza: nessun useEffect, nessun localStorage, nessuna
   chiamata geo. L'HTML del server è già nella lingua corretta al
   primo render, quindi non c'è flash di contenuto italiano su /en.
   ============================================================ */

type I18nContextValue = {
  lang: Lang;
  /** Contenuti localizzati per la lingua attiva. */
  c: SiteContent;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  const value = useMemo<I18nContextValue>(
    () => ({ lang, c: getSiteContent(lang) }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within a LanguageProvider');
  return ctx;
}
