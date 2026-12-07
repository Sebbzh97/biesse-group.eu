import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import { writeFile } from 'node:fs/promises';

const SRC = 'public/biesse-group-logo.png';
const APP = 'app';

// Quadrato navy del marchio "B" (con "S" azzurra) nel logo ufficiale 1509×355.
// Escluso il simbolo ® e i margini bianchi: solo il quadrato pieno.
const MARK = { left: 21, top: 11, width: 303, height: 332 };
// Navy esatto del quadrato del brand (#272361): usato sia come colore della
// tessera sia per rimpiazzare lo sfondo bianco / gli angoli arrotondati del
// ritaglio, così la "S" azzurra resta leggibile e non compaiono bordi bianchi.
const NAVY = { r: 39, g: 35, b: 97, alpha: 1 };

// Ritaglia il quadrato e sostituisce i pixel biancastri (sfondo e angoli
// arrotondati) con il navy del brand, per fondersi con la tessera.
async function markBuffer() {
  const { data, info } = await sharp(SRC)
    .extract(MARK)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const ch = info.channels;
  for (let i = 0; i < data.length; i += ch) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (r > 225 && g > 225 && b > 225) {
      data[i] = NAVY.r;
      data[i + 1] = NAVY.g;
      data[i + 2] = NAVY.b;
      if (ch === 4) data[i + 3] = 255;
    }
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: ch } })
    .png()
    .toBuffer();
}

// Marchio centrato (contain) su una tessera navy con angoli arrotondati.
async function tile(size, { pad = 0.18, radius = 0.22 } = {}) {
  const mark = await markBuffer();
  const inner = Math.round(size * (1 - pad * 2));
  const resized = await sharp(mark)
    .resize(inner, inner, { fit: 'contain', background: NAVY })
    .toBuffer();

  const r = Math.round(size * radius);
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" ry="${r}"/></svg>`,
  );

  return sharp({ create: { width: size, height: size, channels: 4, background: NAVY } })
    .composite([
      { input: resized, gravity: 'center' },
      { input: mask, blend: 'dest-in' }, // ritaglia gli angoli arrotondati
    ])
    .png()
    .toBuffer();
}

// icon.png (512) per browser moderni / PWA
await writeFile(`${APP}/icon.png`, await tile(512));
// apple-icon.png (180): iOS applica il proprio rounding, quindi tessera piena
await writeFile(`${APP}/apple-icon.png`, await tile(180, { radius: 0.001 }));
// favicon.ico multi-size (16/32/48)
const ico = await pngToIco([
  await tile(16, { pad: 0.12, radius: 0.16 }),
  await tile(32, { pad: 0.16, radius: 0.2 }),
  await tile(48, { pad: 0.16, radius: 0.2 }),
]);
await writeFile(`${APP}/favicon.ico`, ico);

console.log('Favicon generate: app/icon.png, app/apple-icon.png, app/favicon.ico');
