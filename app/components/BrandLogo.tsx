import Image from 'next/image';

/**
 * Official Biesse Group logo (registered mark — used untouched, never altered,
 * recoloured, or re-processed, so the ® and all edges stay pixel-perfect).
 * Natural size 1509×355 (ratio ~4.25). The pristine file has a WHITE background;
 * nav and footer expose a light/white band so that white blends in seamlessly
 * and the logo sits on it directly — no plate, box, or background around the mark.
 */
export function BrandLogo({
  height = 30,
  priority = false,
}: {
  height?: number;
  priority?: boolean;
}) {
  const ratio = 1509 / 355; // natural dimensions of the pristine PNG
  return (
    <Image
      src="/biesse-group-logo.png"
      alt="Biesse Group"
      width={Math.round(height * ratio)}
      height={height}
      priority={priority}
      style={{ height, width: 'auto', display: 'block' }}
    />
  );
}
