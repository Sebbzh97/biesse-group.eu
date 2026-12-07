'use client';

import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import type { Lang } from '../lib/i18n/config';
import { getSiteContent, regionLabel, localeTag } from '../lib/i18n/content';

const GEO_URL = '/geo/italy-regions.geojson';

type RegionTotal = { count: number; kwp: number };

export function ItalyMap({
  selected,
  onSelect,
  totals,
  allKey,
  lang,
}: {
  selected: string;
  onSelect: (region: string) => void;
  totals: Record<string, RegionTotal>;
  allKey: string;
  lang: Lang;
}) {
  const ex = getSiteContent(lang).explorer;
  const locale = localeTag(lang);
  return (
    <div style={{ position: 'relative' }}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ center: [12.4, 41.9], scale: 2200 }}
        width={460}
        height={560}
        style={{ width: '100%', height: 'auto' }}
        role="group"
        aria-label={ex.mapAria}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const name: string = geo.properties.reg_name;
              const has = totals[name];
              const isSelected = selected === name;
              const fill = isSelected
                ? 'var(--color-primary)'
                : has
                  ? 'rgba(0,162,233,0.32)'
                  : 'var(--surface-tint)';
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onClick={() => has && onSelect(isSelected ? allKey : name)}
                  tabIndex={has ? 0 : -1}
                  onKeyDown={(e: React.KeyboardEvent) => {
                    if (has && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      onSelect(isSelected ? allKey : name);
                    }
                  }}
                  role={has ? 'button' : 'img'}
                  aria-pressed={has ? isSelected : undefined}
                  aria-label={
                    has
                      ? ex.regionAria(regionLabel(lang, name), has.count, has.kwp.toLocaleString(locale))
                      : regionLabel(lang, name)
                  }
                  style={{
                    default: {
                      fill,
                      stroke: '#fff',
                      strokeWidth: 0.75,
                      outline: 'none',
                      cursor: has ? 'pointer' : 'default',
                      transition: 'fill 0.15s ease',
                    },
                    hover: {
                      fill: has && !isSelected ? 'rgba(0,162,233,0.55)' : fill,
                      stroke: '#fff',
                      strokeWidth: 0.75,
                      outline: 'none',
                      cursor: has ? 'pointer' : 'default',
                    },
                    pressed: { fill: 'var(--color-primary)', outline: 'none' },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {/* Legenda */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--space-4)',
          marginTop: 'var(--space-4)',
          fontSize: 'var(--text-xs)',
          color: 'var(--text-tertiary)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ width: 12, height: 12, background: 'rgba(0,162,233,0.32)', display: 'inline-block' }} />
          {ex.legendActive}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span style={{ width: 12, height: 12, background: 'var(--color-primary)', display: 'inline-block' }} />
          {ex.legendSelected}
        </span>
      </div>
    </div>
  );
}
