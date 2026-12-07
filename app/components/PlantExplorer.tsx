'use client';

import { useCallback, useMemo, useState } from 'react';
import Image from 'next/image';
import { Card, Tag } from '@biesse/ds';
import type { Plant } from '../lib/site-data';
import { ItalyMap } from './ItalyMap';
import { ProjectVideoDialog } from './ProjectVideoDialog';
import { useI18n } from '../lib/i18n/LanguageProvider';
import { regionLabel, sectorLabel, localeTag } from '../lib/i18n/content';

// La chiave del filtro "tutti" resta stabile e indipendente dalla lingua:
// filtra la logica, non compare mai a schermo (mostriamo ex.all).
const ALL = '__ALL__';

type PlantExplorerProps = {
  plants: readonly Plant[];
};

export function PlantExplorer({ plants }: PlantExplorerProps) {
  const { c, lang } = useI18n();
  const ex = c.explorer;
  const locale = localeTag(lang);

  const [region, setRegion] = useState<string>(ALL);
  const [sector, setSector] = useState<string>(ALL);
  const [selectedVideo, setSelectedVideo] = useState<{ name: string; videoIds: readonly string[] } | null>(null);
  const closeVideo = useCallback(() => setSelectedVideo(null), []);

  const regions = useMemo(() => [ALL, ...Array.from(new Set(plants.map((p) => p.region)))], [plants]);
  const sectors = useMemo(() => [ALL, ...Array.from(new Set(plants.map((p) => p.sector)))], [plants]);

  // Totali per regione, per colorare e annotare la mappa
  const regionTotals = useMemo(() => {
    const acc: Record<string, { count: number; kwp: number }> = {};
    for (const p of plants) {
      acc[p.region] ??= { count: 0, kwp: 0 };
      acc[p.region].count += 1;
      acc[p.region].kwp += p.kwp;
    }
    return acc;
  }, [plants]);

  const filtered = useMemo(
    () =>
      plants.filter(
        (p) => (region === ALL || p.region === region) && (sector === ALL || p.sector === sector),
      ),
    [plants, region, sector],
  );

  // Traduce l'etichetta mostrata mantenendo la chiave di filtro invariata.
  const optionLabel = (kind: 'region' | 'sector', value: string) => {
    if (value === ALL) return ex.all;
    return kind === 'region' ? regionLabel(lang, value) : sectorLabel(lang, value);
  };

  const filterRow = (
    kind: 'region' | 'sector',
    label: string,
    options: string[],
    active: string,
    set: (v: string) => void,
  ) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-3)' }}>
      <span
        style={{
          fontSize: 'var(--text-xs)',
          fontWeight: 'var(--weight-bold)',
          textTransform: 'uppercase',
          letterSpacing: 'var(--tracking-wide)',
          color: 'var(--text-tertiary)',
          minWidth: '5rem',
        }}
      >
        {label}
      </span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
        {options.map((opt) => {
          const isActive = opt === active;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => set(opt)}
              aria-pressed={isActive}
              style={{
                appearance: 'none',
                cursor: 'pointer',
                border: `1px solid ${isActive ? 'var(--color-primary)' : 'var(--border-default)'}`,
                background: isActive ? 'var(--color-primary)' : 'transparent',
                color: isActive ? 'var(--color-deep-navy-800)' : 'var(--text-secondary)',
                font: 'inherit',
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--weight-medium)',
                padding: 'var(--space-2) var(--space-4)',
                transition: 'all 0.15s ease',
              }}
            >
              {optionLabel(kind, opt)}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <div
        style={{
        display: 'grid',
        gap: 'var(--space-10)',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        alignItems: 'start',
      }}
    >
      {/* Colonna mappa */}
      <div style={{ position: 'sticky', top: 'calc(var(--nav-height) + var(--space-6))' }}>
        <p
          style={{
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--weight-bold)',
            textTransform: 'uppercase',
            letterSpacing: 'var(--tracking-wide)',
            color: 'var(--text-tertiary)',
            margin: '0 0 var(--space-3)',
          }}
        >
          {ex.mapLabel}
        </p>
        <ItalyMap
          selected={region}
          onSelect={setRegion}
          totals={regionTotals}
          allKey={ALL}
          lang={lang}
        />
      </div>

      {/* Colonna filtri + griglia */}
      <div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
          {filterRow('region', ex.regionLabel, regions, region, setRegion)}
          {filterRow('sector', ex.sectorLabel, sectors, sector, setSector)}
        </div>

        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', margin: '0 0 var(--space-6)' }}>
          {ex.countText(filtered.length, filtered.reduce((sum, p) => sum + p.kwp, 0).toLocaleString(locale))}
        </p>

        <div
          style={{
            display: 'grid',
            gap: 'var(--space-5)',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          }}
        >
        {filtered.map((p, i) => (
          <Card
            key={p.name + p.region}
            padding="none"
            interactive
            style={{ position: 'relative', overflow: 'hidden', minHeight: '260px', border: 'none' }}
          >
            {/* Foto reale dell'impianto come sfondo, ottimizzata da next/image
                (ridimensionata alla card, servita in AVIF/WebP, lazy sotto la piega) */}
            <Image
              src={p.image}
              alt={ex.cardAlt(p.name, regionLabel(lang, p.region))}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
              priority={i < 6}
              loading={i < 6 ? undefined : 'lazy'}
              style={{ objectFit: 'cover' }}
            />
            {/* Velatura deep-navy per leggibilità del testo */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(0,30,60,0.35) 0%, rgba(0,30,60,0.55) 45%, rgba(0,20,40,0.94) 100%)',
              }}
            />
            {p.videoIds ? (
              <button
                type="button"
                className="project-video-trigger"
                aria-label={ex.videoAria(p.name)}
                aria-haspopup="dialog"
                onClick={() => setSelectedVideo({ name: p.name, videoIds: p.videoIds! })}
              >
                <span className="project-video-play" aria-hidden="true">
                  <span className="project-video-play-icon" />
                  <span>Video</span>
                </span>
              </button>
            ) : null}
            <div
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-4)',
                height: '100%',
                minHeight: '260px',
                padding: 'var(--space-6)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                <Tag variant="default">{sectorLabel(lang, p.sector)}</Tag>
              </div>
              <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-inverse)', margin: 0 }}>
                {p.name}
              </h3>
              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-on-dark)' }}>
                <span style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.75)' }}>{regionLabel(lang, p.region)}</span>
                <span style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-inverse)' }}>
                  {p.kwp} <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent)', fontWeight: 'var(--weight-semibold)' }}>kWp</span>
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

        {filtered.length === 0 ? (
          <p style={{ textAlign: 'center', padding: 'var(--space-12)', color: 'var(--text-tertiary)' }}>
            {ex.empty}
          </p>
        ) : null}
      </div>
      </div>

      {selectedVideo ? (
        <ProjectVideoDialog
          projectName={selectedVideo.name}
          videoIds={selectedVideo.videoIds}
          title={ex.videoTitle}
          videoLabel={ex.videoLabel}
          closeLabel={ex.closeVideo}
          onClose={closeVideo}
        />
      ) : null}
    </>
  );
}
