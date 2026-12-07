/* ============================================================
   Biesse Group - Site content
   Tutti i contenuti derivano dal brief ufficiale (Brief_Sito_Web_
   BiesseGroup_v2). Singola fonte per nav, sedi, IR, portafoglio.

   ── COUNTER AUTO-AGGIORNANTI ──
   I numeri del sito (MW installati, clienti O&M, CO₂ evitata, ecc.)
   NON sono hardcoded: derivano da `getPortfolioMetrics()`, che somma
   gli impianti elencati in PLANTS a una baseline documentata.
   Per aggiornare i counter in futuro basta aggiungere un oggetto a
   PLANTS: hero, portafoglio, investor relations e sostenibilità si
   ricalcolano da soli.
   ============================================================ */

export const COMPANY = {
  email: 'biesse@biesse-group.eu',
  phone: '+39 035 4124473',
  legalName: 'Biesse Holding Gest Capital S.p.A.',
  piva: 'IT04630300160',
  founder: 'Stefano Belussi',
  founded: 2010,
};

/* ── Portafoglio impianti (dati realistici coerenti col brief) ──
   Le immagini sono foto reali di impianti Biesse Group (biesse-group.eu/lavori).
   Questa è la fonte unica dei counter: aggiungi qui un nuovo lavoro
   (name, sector, region, kwp, image) e i totali si aggiornano. */
export type Plant = {
  name: string;
  sector: string;
  region: string;
  kwp: number;
  image: string;
  videoIds?: readonly string[];
};

export const PLANTS: readonly Plant[] = [
  { name: 'Sicim', sector: 'Manifattura', region: 'Emilia-Romagna', kwp: 2028, image: '/lavori/sicim-2028kwp.jpg', videoIds: ['fMMKDwrwT7U'] },
  { name: 'Duem', sector: 'Manifattura', region: 'Emilia-Romagna', kwp: 140, image: '/lavori/duem-140kwp.jpg', videoIds: ['145Iqi_JRYw'] },
  { name: 'Mitutoyo', sector: 'Manifattura', region: 'Lombardia', kwp: 220, image: '/lavori/mitutoyo-220kwp.jpg', videoIds: ['VN6dmDksu4Q'] },
  { name: 'Sacma', sector: 'Manifattura', region: 'Lombardia', kwp: 200, image: '/lavori/sacma-200kwp.jpg', videoIds: ['QsqT-dsRDl4'] },
  { name: 'Orman + Ormatec', sector: 'Manifattura', region: 'Lombardia', kwp: 275, image: '/lavori/orman-ormatec-275kwp.jpg', videoIds: ['E1W67-ikm9I'] },
  { name: 'Temakrom', sector: 'Manifattura', region: 'Lombardia', kwp: 145, image: '/lavori/temakrom-145kwp.jpg', videoIds: ['nV5Wv-VEZS8', 'w_uN9YllXM8'] },
  { name: 'Sistema Pozzi', sector: 'Manifattura', region: 'Lombardia', kwp: 140, image: '/lavori/sistema-pozzi-140kwp.jpg' },
  { name: 'Zetah', sector: 'Manifattura', region: 'Lombardia', kwp: 60, image: '/lavori/zetah-60kwp.jpg', videoIds: ['Aiv5sGdRZTo'] },
  { name: 'ABC', sector: 'Manifattura', region: 'Lombardia', kwp: 60, image: '/lavori/abc-60kwp.jpg', videoIds: ['66jhDIFyX0w', 'UK-lDbrxemY'] },
  { name: 'Luis', sector: 'Manifattura', region: 'Lombardia', kwp: 50, image: '/lavori/luis-50kwp.jpg' },
  { name: 'ACS', sector: 'Manifattura', region: 'Lombardia', kwp: 45, image: '/lavori/acs-45kwp.jpg', videoIds: ['t275HjhG_8E'] },
  { name: 'Vajont', sector: 'Ristorazione', region: 'Lombardia', kwp: 40, image: '/lavori/vajont-40kwp.jpg', videoIds: ['Jt5wk1whyRQ'] },
  { name: 'Zerbini', sector: 'Manifattura', region: 'Lombardia', kwp: 30, image: '/lavori/zerbini-30kwp.jpg', videoIds: ['TigYRC5oofg'] },
  { name: 'Biesse Holding', sector: 'Manifattura', region: 'Lombardia', kwp: 10, image: '/lavori/biesse-holding-10kwp.jpg', videoIds: ['v-X2imKrN-k'] },
  { name: 'Lanzeni', sector: 'Manifattura', region: 'Lombardia', kwp: 10.2, image: '/lavori/lanzeni-10kwp.jpg' },
  { name: 'Cmt', sector: 'Manifattura', region: 'Piemonte', kwp: 25, image: '/lavori/cmt-25kwp.jpg' },
  { name: 'Nuova Icom', sector: 'Manifattura', region: 'Sardegna', kwp: 350, image: '/lavori/nuova-icom-350kwp.jpg', videoIds: ['YvE_lBSDaLw'] },
  { name: 'Elasto Meccanica', sector: 'Manifattura', region: 'Sardegna', kwp: 275.4, image: '/lavori/elasto-meccanica-275kwp.jpg', videoIds: ['PIKHtWqyTz8'] },
  { name: 'Imos', sector: 'Manifattura', region: 'Sardegna', kwp: 200, image: '/lavori/imos-200kwp.jpg' },
  { name: 'Modulor', sector: 'Manifattura', region: 'Sardegna', kwp: 150, image: '/lavori/modulor-150kwp.jpg' },
  { name: "E' Ambiente", sector: 'Ambiente', region: 'Sardegna', kwp: 150, image: '/lavori/e-ambiente-150kwp.jpg', videoIds: ['fvddd1cOdwg'] },
  { name: 'Panificio Battacone', sector: 'Agroalimentare', region: 'Sardegna', kwp: 135, image: '/lavori/panificio-battacone-135kwp.jpg', videoIds: ['HLKNKKFcfpI'] },
  { name: 'Ecoservice', sector: 'Ambiente', region: 'Sardegna', kwp: 100, image: '/lavori/ecoservice-100kwp.jpg', videoIds: ['CnjgaVKNYQ0'] },
  { name: 'Panificio Manos', sector: 'Agroalimentare', region: 'Sardegna', kwp: 100, image: '/lavori/panificio-manos-100kwp.jpg' },
  { name: 'Mi.Da Charter', sector: 'Servizi', region: 'Sardegna', kwp: 70, image: '/lavori/mida-charter-70kwp.jpg' },
  { name: 'Caseificio Corvetto', sector: 'Agroalimentare', region: 'Sardegna', kwp: 50, image: '/lavori/caseificio-corvetto-50kwp.jpg' },
  { name: 'Pisano Group', sector: 'Agroalimentare', region: 'Sardegna', kwp: 49.98, image: '/lavori/pisano-group-50kwp.jpg' },
  { name: 'Cs Nautica', sector: 'Servizi', region: 'Sardegna', kwp: 40, image: '/lavori/cs-nautica-40kwp.jpg' },
  { name: 'Anglona - Nulvi', sector: 'Residenziale', region: 'Sardegna', kwp: 40, image: '/lavori/anglona-nulvi-40kwp.jpg' },
  { name: 'Anglona - Viddalba', sector: 'Residenziale', region: 'Sardegna', kwp: 20, image: '/lavori/anglona-viddalba-20kwp.jpg' },
  { name: 'Emme Interior', sector: 'Manifattura', region: 'Sardegna', kwp: 17, image: '/lavori/emme-interior-17kwp.jpg' },
  { name: 'Gianni Figus', sector: 'Residenziale', region: 'Sardegna', kwp: 15, image: '/lavori/gianni-figus-15kwp.jpg' },
  { name: 'Erbe di Brai Loi', sector: 'Agroalimentare', region: 'Sardegna', kwp: 15, image: '/lavori/erbe-di-brai-loi-15kwp.jpg' },
  { name: 'Pes Giovanni', sector: 'Residenziale', region: 'Sardegna', kwp: 15, image: '/lavori/pes-giovanni-15kwp.jpg' },
  { name: 'Casa Corrias', sector: 'Residenziale', region: 'Sardegna', kwp: 10, image: '/lavori/casa-corrias-10kwp.jpg' },
  { name: 'Port Services', sector: 'Servizi', region: 'Sardegna', kwp: 70, image: '/lavori/port-services-70kwp.jpg' },
  { name: 'Termosa Design', sector: 'Manifattura', region: 'Sardegna', kwp: 60, image: '/lavori/termosa-design-60kwp.jpg' },
  { name: 'Ter.mo.sa', sector: 'Manifattura', region: 'Sardegna', kwp: 60, image: '/lavori/termosa-60kwp.jpg' },
  { name: 'SCM di Ledda', sector: 'Manifattura', region: 'Sardegna', kwp: 35, image: '/lavori/scm-ledda-35kwp.jpg' },
  { name: 'Villaggio Ambientale', sector: 'Servizi', region: 'Sardegna', kwp: 30, image: '/lavori/villaggio-ambientale-30kwp.jpg' },
  { name: 'Zizi Francesco', sector: 'Residenziale', region: 'Sardegna', kwp: 25, image: '/lavori/zizi-francesco-25kwp.jpg', videoIds: ['IjNjE2vsaNM'] },
  { name: 'Pneus', sector: 'Servizi', region: 'Sardegna', kwp: 20, image: '/lavori/pneus-20kwp.jpg', videoIds: ['c1ylYzG_ULk'] },
  { name: 'SGL', sector: 'Manifattura', region: 'Sardegna', kwp: 10, image: '/lavori/sgl-10kwp.jpg' },
  { name: 'Valle Tignosu Soc. Coop', sector: 'Agroalimentare', region: 'Sardegna', kwp: 10, image: '/lavori/valle-tignosu-10kwp.jpg' },
  { name: 'Se.Sa. di Sechi Salvatore', sector: 'Servizi', region: 'Sardegna', kwp: 10, image: '/lavori/sesa-sechi-10kwp.jpg' },
  { name: 'Sicim - Revamping', sector: 'Utility', region: 'Puglia', kwp: 1000, image: '/lavori/sicim-revamping-1000kwp.jpg' },
  { name: 'Emme Lattoneria', sector: 'Manifattura', region: 'Calabria', kwp: 350, image: '/lavori/emme-lattoneria-350kwp.jpg' },
  { name: 'IPLE', sector: 'Manifattura', region: 'Calabria', kwp: 100, image: '/lavori/iple-100kwp.jpg' },
  { name: 'Azienda Agricola Castellaci', sector: 'Agroalimentare', region: 'Calabria', kwp: 100, image: '/lavori/azienda-agricola-castellaci-100kwp.jpg' },
  { name: 'Tre Effe', sector: 'Servizi', region: 'Calabria', kwp: 100, image: '/lavori/tre-effe-100kwp.jpg' },
  { name: 'Telsa', sector: 'Manifattura', region: 'Calabria', kwp: 100, image: '/lavori/telsa-100kwp.jpg' },
  { name: 'Ferrarello', sector: 'Manifattura', region: 'Calabria', kwp: 100, image: '/lavori/ferrarello-100kwp.jpg' },
  { name: 'Costa Jonica', sector: 'Servizi', region: 'Calabria', kwp: 100, image: '/lavori/costa-jonica-100kwp.jpg' },
];

/* Impianti già a portafoglio non dettagliati singolarmente come card.
   Sommati al campione PLANTS ricostruiscono i totali reali dichiarati
   (63 MW installati, 38 MW in O&M, 59 clienti). Quando un impianto
   storico viene aggiunto come card in PLANTS, va scalato da qui per
   evitare doppi conteggi. Baseline ricalibrata ad ogni aggiunta di card.
   Ultimo aggiornamento: campione Sud (Sicim revamping in Puglia + 7 impianti in Calabria). */
const PORTFOLIO_BASELINE = {
  kwp: 55_439, // 55,44 MW non elencati (+ 7,56 MW campione = 63 MW)
  omKwp: 30_439, // 30,44 MW in O&M non elencati (+ 7,56 MW = 38 MW)
  clients: 6, // clienti O&M non nel campione (+ 53 campione = 59)
};

/* Coefficienti ambientali calibrati sulle stime interne pubblicate ed
   espressi per MW, così da scalare con la crescita del portafoglio. */
const GWH_PER_MW = 58 / 47; // producibilità media annua
const CO2_KT_PER_MW = 62 / 47; // CO₂ evitata annua

export function getPortfolioMetrics() {
  const sampleKwp = PLANTS.reduce((sum, p) => sum + p.kwp, 0);
  const totalKwp = PORTFOLIO_BASELINE.kwp + sampleKwp;
  const omKwp = PORTFOLIO_BASELINE.omKwp + sampleKwp;

  const installedMW = Math.round(totalKwp / 1000);
  const omMW = Math.round(omKwp / 1000);
  const clients = PORTFOLIO_BASELINE.clients + PLANTS.length;
  const yearsActive = new Date().getFullYear() - COMPANY.founded;
  const energyGWh = installedMW * GWH_PER_MW;
  const co2Kt = installedMW * CO2_KT_PER_MW;

  return { installedMW, omMW, clients, yearsActive, energyGWh, co2Kt, plantsListed: PLANTS.length };
}

export const METRICS = getPortfolioMetrics();

export const SEDI = [
  {
    role: 'Sede legale e commerciale',
    city: 'Treviolo (BG)',
    address: 'Via Piave 41, 24048 Treviolo (BG)',
    note: 'Quartier generale del Gruppo',
  },
  {
    role: 'Presidio Sud',
    city: 'San Gregorio Magno (SA)',
    address: 'Via Mataruso 7, 84020 San Gregorio Magno (SA)',
    note: 'Copertura Centro-Sud Italia',
  },
  {
    role: 'Presidio Sardegna Sud',
    city: 'Assemini (CA)',
    address: 'Zona Ind. Macchiareddu Strada 4 SNC, 09032 Assemini (CA)',
    note: 'Copertura Sardegna meridionale',
  },
  {
    role: 'Presidio Sardegna Nord',
    city: 'Sassari (SS)',
    address: 'Via Paolo De Falcos SNC, 07100 Sassari (SS)',
    note: 'Copertura Sardegna settentrionale',
  },
];

export const SERVICES = [
  {
    n: '01',
    anchor: 'epc',
    title: 'EPC: Chiavi in mano',
    desc: 'Impianti fotovoltaici industriali e commerciali da 20kW a 2MW. Coperture capannoni, pensiline, cabine in media tensione. Team interno con competenze di sviluppo, progettazione e installazione.',
  },
  {
    n: '02',
    anchor: 'piano-rateale',
    title: 'Piano rateale diretto',
    desc: 'Il cliente paga in rate mensili fino a 60 mesi senza coinvolgere la propria banca, senza merito creditizio, senza interessi e senza segnalazione in Centrale Rischi.',
  },
  {
    n: '03',
    anchor: 'om',
    title: 'O&M: Manutenzione decennale',
    desc: "Contratto decennale firmato contestualmente all'EPC. Monitoraggio h24, controllo remoto del rendimento, intervento garantito entro 48 ore su tutto il territorio nazionale.",
  },
];

export const CERTIFICATIONS = [
  { name: 'ISO 9001', detail: 'Elettra 3 S.r.l., certificazione 2024', tag: 'Qualità', fileId: 'certificazione-iso-9001-elettra3-2024' },
  { name: 'Green Bond', detail: 'Due emissioni collocate (2021, 2024)', tag: 'Finanza', fileId: undefined as string | undefined },
  ];

/* ── Investor Relations ── */

export const GREEN_BONDS = [
  { emission: '1ª emissione', date: 'Marzo 2021', amount: '€ 300.000', rate: '6,65%', status: '36 mesi · Rimborsato', active: false },
  { emission: '2ª emissione', date: '2024', amount: '€ 500.000', rate: '7,00%', status: '5 anni · In corso', active: true },
];

export const GREEN_BOND_DOCUMENTS = [
  { key: 'subscription', id: 'green-bond-modulo-sottoscrizione-condizioni-definitive-2025', date: '5 giugno 2025' },
  { key: 'information', id: 'green-bond-nota-informativa-2024', date: '5 giugno 2024' },
  { key: 'programme', id: 'green-bond-programma-emissione-collocamento-2024-2029', date: '5 giugno 2024' },
  { key: 'regulation', id: 'green-bond-regolamento-prestito-obbligazionario-2024', date: '7 giugno 2024' },
] as const;

/* ── Download dei PDF ──────────────────────────────────────────────────────

   I PDF risiedono su blob storage (CDN), ma NON vengono linkati direttamente:
   passano dalla nostra route `/api/documento`. Il perché è importante.

   1. Il CDN serve i file con header `Content-Disposition: inline`, che dice al
      browser di VISUALIZZARE il file anziché salvarlo. Nessun attributo lato
      client può sovrascrivere un header del server: per questo fallivano sia
      l'attributo `download` sia `target="_blank"`.
   2. L'attributo `download` viene ignorato dai browser sulle risorse
      CROSS-ORIGIN. Servendo dalla nostra origine torna valido, e diventa la
      seconda garanzia oltre all'header.
   3. I nomi sui blob contengono `%20` e un hash casuale: è il tipo di nome che
      su Safari (macOS e iOS) provoca l'errore "impossibile salvare il file".
      La route impone un nome pulito, es. `bhgc-bilancio-2025.pdf`.

   Ogni documento è registrato qui sotto con un id stabile; la route accetta
   SOLO questi id, così non diventa un proxy aperto verso URL arbitrari.
   L'id funge anche da nome file finale (`<id>.pdf`).

   I file risiedono nello store Blob PERMANENTE del progetto, con pathname
   puliti e stabili (`bilanci/<id>.pdf`, `comunicati/<id>.pdf`). In precedenza
   stavano sullo storage temporaneo dell'anteprima, i cui URL sono legati alla
   sessione di sviluppo e non sopravvivono in produzione. */

/* Host pubblico dello store Blob del progetto. */
const BLOB_BASE = 'https://yafnsvv9ktzf9jty.public.blob.vercel-storage.com';

export type DocumentEntry = { id: string; url: string; pathname: string };

/** Cartella di destinazione nello store, unica regola condivisa. */
export function blobPathname(id: string): string {
  const folder = id.startsWith('comunicato-')
    ? 'comunicati'
    : id.startsWith('certificazione-')
      ? 'certificazioni'
      : id.startsWith('green-bond-')
        ? 'green-bond'
        : 'bilanci';
  return `${folder}/${id}.pdf`;
}

/* Elenco degli id: unica fonte di verità. Gli URL sono derivati, così
   aggiungere un documento richiede una sola riga. */
const DOCUMENT_IDS = [
  /* Bilanci e note integrative — esercizio 2025 */
  'bhgc-bilancio-2025',
  'bhgc-nota-integrativa-2025',
  'biesse-holding-bilancio-2025',
  'biesse-holding-nota-integrativa-2025',
  'elettra3-bilancio-2025',
  'elettra3-nota-integrativa-2025',
  /* Comunicati ufficiali */
  'comunicato-1-semestre-2026',
  'comunicato-2-semestre-2025',
  'comunicato-1-semestre-2025',
  'comunicato-2-semestre-annualita-2024',
  'comunicato-1-semestre-2024',
  'comunicato-3-quadrimestre-2023',
  'comunicato-2-quadrimestre-2023',
  'comunicato-1-quadrimestre-2023',
  'comunicato-4-trimestre-2022',
  'comunicato-3-trimestre-2022',
  'comunicato-2-trimestre-semestrale-2022',
  'comunicato-1-trimestre-2022',
  /* Certificazioni */
  'certificazione-iso-9001-elettra3-2024',
  /* Documentazione Green Bond */
  'green-bond-modulo-sottoscrizione-condizioni-definitive-2025',
  'green-bond-nota-informativa-2024',
  'green-bond-programma-emissione-collocamento-2024-2029',
  'green-bond-regolamento-prestito-obbligazionario-2024',
] as const;

export const DOCUMENT_REGISTRY: DocumentEntry[] = DOCUMENT_IDS.map((id) => {
  const pathname = blobPathname(id);
  return { id, pathname, url: `${BLOB_BASE}/${pathname}` };
});

/** Risolve un id del registro nel suo URL sullo store Blob. */
export function resolveDocument(id: string): DocumentEntry | undefined {
  return DOCUMENT_REGISTRY.find((d) => d.id === id);
}

/** URL di download da usare in TUTTI i link ai PDF. */
export function pdfDownloadUrl(id: string): string {
  return `/api/documento/${id}.pdf`;
}

/* Bilanci d'esercizio e note integrative, raggruppati per esercizio (dal più recente).
   Ogni società del gruppo espone il bilancio e la relativa nota integrativa. */
export const BILANCI = [
  {
    year: '2025',
    entities: [
      {
        entity: 'Biesse Holding Gest Capital S.p.A.',
        bilancio: 'bhgc-bilancio-2025',
        nota: 'bhgc-nota-integrativa-2025',
      },
      {
        entity: 'Biesse Holding S.r.l.',
        bilancio: 'biesse-holding-bilancio-2025',
        nota: 'biesse-holding-nota-integrativa-2025',
      },
      {
        entity: 'Elettra 3 S.r.l.',
        bilancio: 'elettra3-bilancio-2025',
        nota: 'elettra3-nota-integrativa-2025',
      },
    ],
  },
];

/* Comunicati finanziari ufficiali, raggruppati per anno di riferimento (dal più recente).
   Attenzione ai periodi: il 2022 è per trimestri, il 2023 per quadrimestri, dal 2024 sono semestrali.
   Le relazioni semestrali (dal 2025) sono consolidate a livello di Gruppo. Nuovi comunicati
   semestrali si aggiungono qui in testa al proprio anno. */
export const COMUNICATI = [
  {
    year: '2026',
    items: [
      { period: '1° semestre', date: '13 luglio 2026', file: 'comunicato-1-semestre-2026' },
    ],
  },
  {
    year: '2025',
    items: [
      { period: '2° semestre', date: '19 gennaio 2026', file: 'comunicato-2-semestre-2025' },
      { period: '1° semestre', date: '10 luglio 2025', file: 'comunicato-1-semestre-2025' },
    ],
  },
  {
    year: '2024',
    items: [
      { period: '2° semestre e annualità', date: '31 gennaio 2025', file: 'comunicato-2-semestre-annualita-2024' },
      { period: '1° semestre', date: '30 luglio 2024', file: 'comunicato-1-semestre-2024' },
    ],
  },
  {
    year: '2023',
    items: [
      { period: '3° quadrimestre', date: '2 febbraio 2024', file: 'comunicato-3-quadrimestre-2023' },
      { period: '2° quadrimestre', date: '19 settembre 2023', file: 'comunicato-2-quadrimestre-2023' },
      { period: '1° quadrimestre', date: '11 luglio 2023', file: 'comunicato-1-quadrimestre-2023' },
    ],
  },
  {
    year: '2022',
    items: [
      { period: '4° trimestre', date: '12 gennaio 2023', file: 'comunicato-4-trimestre-2022' },
      { period: '3° trimestre', date: '3 ottobre 2022', file: 'comunicato-3-trimestre-2022' },
      { period: '2° trimestre e semestrale', date: '5 luglio 2022', file: 'comunicato-2-trimestre-semestrale-2022' },
      { period: '1° trimestre', date: '4 aprile 2022', file: 'comunicato-1-trimestre-2022' },
    ],
  },
];




