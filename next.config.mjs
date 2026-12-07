/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@biesse/ds'],
  images: {
    // Serve formati moderni molto più leggeri dei JPG/PNG originali (2-3 MB → decine di KB)
    formats: ['image/avif', 'image/webp'],
    // Larghezze coerenti con le card del portafoglio e con l'hero full-bleed
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600, 1920],
    imageSizes: [240, 320, 384],
    minimumCacheTTL: 31536000,
  },
};

export default nextConfig;
