import { resolveDocument } from '@/app/lib/site-data';

/* Route di download dei documenti PDF (bilanci, note integrative, comunicati).

   Serve i file dalla NOSTRA origine anziché linkare il CDN, per tre ragioni
   che insieme rendono il download affidabile su ogni browser, mobile incluso:

   1. `Content-Disposition: attachment` — il CDN dei blob serve i file come
      `inline` (il browser li visualizza e non li salva) e nessun attributo
      lato client può sovrascrivere un header del server. Qui lo imponiamo.
   2. Nome file pulito — i blob hanno nomi con `%20` e hash casuale, che su
      Safari (macOS/iOS) causano l'errore "impossibile salvare il file".
      Esponiamo `bhgc-bilancio-2025.pdf`, dichiarato sia nell'header sia nel
      percorso dell'URL (iOS Safari deriva il nome dal percorso).
   3. Same-origin — l'attributo `download` sugli anchor viene ignorato dai
      browser sulle risorse cross-origin; servendo da qui torna efficace.

   Accetta solo gli id presenti in DOCUMENT_REGISTRY: non è un proxy aperto. */

export const dynamic = 'force-dynamic';

function buildHeaders(filename: string, upstream: Response): Headers {
  const headers = new Headers();
  headers.set('Content-Type', 'application/pdf');
  /* Sia `filename` (compatibilità universale) sia `filename*` (RFC 5987).
     Gli id sono slug ASCII, quindi le due forme coincidono e nessun browser
     deve interpretare caratteri speciali. */
  headers.set(
    'Content-Disposition',
    `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
  );
  const length = upstream.headers.get('content-length');
  if (length) headers.set('Content-Length', length);
  /* Evita che il browser reinterpreti il tipo di contenuto. */
  headers.set('X-Content-Type-Options', 'nosniff');
  /* I documenti sono immutabili: una volta pubblicati non cambiano. */
  headers.set('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  return headers;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;

  /* L'URL è `/api/documento/<id>.pdf`: l'estensione fa parte del nome file. */
  const id = decodeURIComponent(file).replace(/\.pdf$/i, '');
  const entry = resolveDocument(id);

  if (!entry) {
    return new Response('Documento non trovato', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const filename = `${entry.id}.pdf`;

  try {
    const upstream = await fetch(entry.url, { cache: 'no-store' });

    if (!upstream.ok || !upstream.body) {
      console.log('[v0] download upstream non disponibile:', entry.id, upstream.status);
      return new Response('Documento temporaneamente non disponibile', {
        status: 502,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    /* Streaming diretto: nessun buffering dell'intero PDF in memoria. */
    return new Response(upstream.body, {
      status: 200,
      headers: buildHeaders(filename, upstream),
    });
  } catch (error) {
    console.log('[v0] download errore:', entry.id, (error as Error).message);
    return new Response('Errore nel recupero del documento', {
      status: 502,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}

/* Alcuni gestori di download e i controlli di integrità usano HEAD prima di GET. */
export async function HEAD(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const id = decodeURIComponent(file).replace(/\.pdf$/i, '');
  const entry = resolveDocument(id);

  if (!entry) return new Response(null, { status: 404 });

  try {
    const upstream = await fetch(entry.url, { method: 'HEAD', cache: 'no-store' });
    if (!upstream.ok) return new Response(null, { status: 502 });
    return new Response(null, {
      status: 200,
      headers: buildHeaders(`${entry.id}.pdf`, upstream),
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
