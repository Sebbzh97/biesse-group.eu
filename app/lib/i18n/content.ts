import { localePath, type Lang } from './config';
import {
  METRICS,
  COMPANY,
  SEDI,
  CERTIFICATIONS,
  GREEN_BONDS,
  GREEN_BOND_DOCUMENTS,
  BILANCI,
  COMUNICATI,
  pdfDownloadUrl,
} from '../site-data';

/* ============================================================
   Biesse Group — Localized content (IT / EN)
   Fonte unica dei testi visibili. I dati non traducibili
   (numeri, email, kWp, date/file dei documenti, chiavi regione
   per la mappa) restano in site-data.ts; qui vengono solo
   etichettati/tradotti. `getSiteContent(lang)` restituisce
   l'intero albero dei contenuti nella lingua attiva.
   ============================================================ */

/* ── Etichette regioni/settori ──
   La CHIAVE resta italiana perché deve combaciare con `reg_name`
   del geojson e con i valori in PLANTS; qui traduciamo solo il
   testo mostrato a schermo. */
const REGION_EN: Record<string, string> = {
  Lombardia: 'Lombardy',
  Sardegna: 'Sardinia',
  Piemonte: 'Piedmont',
  'Emilia-Romagna': 'Emilia-Romagna',
  Puglia: 'Apulia',
  Calabria: 'Calabria',
};

const SECTOR_EN: Record<string, string> = {
  Manifattura: 'Manufacturing',
  Agroalimentare: 'Agri-food',
  Servizi: 'Services',
  Ambiente: 'Environment',
  Ristorazione: 'Food service',
  Residenziale: 'Residential',
  Utility: 'Utility',
};

export function regionLabel(lang: Lang, region: string): string {
  return lang === 'it' ? region : REGION_EN[region] ?? region;
}

export function sectorLabel(lang: Lang, sector: string): string {
  return lang === 'it' ? sector : SECTOR_EN[sector] ?? sector;
}

export function localeTag(lang: Lang): string {
  return lang === 'it' ? 'it-IT' : 'en-US';
}

/* ── Helper per date e importi finanziari ── */
const MONTH_EN: Record<string, string> = {
  gennaio: 'January',
  febbraio: 'February',
  marzo: 'March',
  aprile: 'April',
  maggio: 'May',
  giugno: 'June',
  luglio: 'July',
  agosto: 'August',
  settembre: 'September',
  ottobre: 'October',
  novembre: 'November',
  dicembre: 'December',
};

function translateDate(lang: Lang, date: string): string {
  if (lang === 'it') return date;
  return date
    .split(' ')
    .map((token) => MONTH_EN[token.toLowerCase()] ?? token)
    .join(' ');
}

const PERIOD_EN: Record<string, string> = {
  '1° semestre': 'H1',
  '2° semestre': 'H2',
  '2° semestre e annualità': 'H2 & full year',
  '1° trimestre': 'Q1',
  '2° trimestre': 'Q2',
  '3° trimestre': 'Q3',
  '4° trimestre': 'Q4',
  '2° trimestre e semestrale': 'Q2 & half-year',
  '1° quadrimestre': '1st four-month period',
  '2° quadrimestre': '2nd four-month period',
  '3° quadrimestre': '3rd four-month period',
};

function translatePeriod(lang: Lang, period: string): string {
  return lang === 'it' ? period : PERIOD_EN[period] ?? period;
}

function translateAmount(lang: Lang, amount: string): string {
  // "€ 300.000" (IT thousands ".") → "€ 300,000" (EN thousands ",")
  return lang === 'it' ? amount : amount.replace(/\./g, ',');
}

function translateRate(lang: Lang, rate: string): string {
  // "6,65%" (IT decimal ",") → "6.65%" (EN decimal ".")
  return lang === 'it' ? rate : rate.replace(',', '.');
}

/* ── Contenuto completo del sito ── */
export function getSiteContent(lang: Lang) {
  const t = (it: string, en: string) => (lang === 'it' ? it : en);
  /* Ogni link interno passa da qui: così un click in inglese resta in inglese. */
  const lp = (path: string) => localePath(lang, path);
  const m = METRICS;

  return {
    /* ── Metadata SEO per pagina ──
       Consumati da generateMetadata di ogni route: title/description
       nella lingua del segmento URL. Le chiavi combaciano con PageKey
       in ./metadata.ts. */
    meta: {
      home: {
        title: t(
          'Biesse Group | Fotovoltaico industriale e commerciale',
          'Biesse Group | Industrial and commercial solar power',
        ),
        description: t(
          `Biesse Group progetta, installa e gestisce impianti fotovoltaici da 20kW a 2MW per PMI. Piano rateale diretto fino a 60 mesi, O&M decennale.`,
          `Biesse Group designs, installs and manages 20kW to 2MW solar plants for SMEs. Direct instalment plan up to 60 months, ten-year O&M.`,
        ),
      },
      chiSiamo: {
        title: t('Chi Siamo', 'About Us'),
        description: t(
          'Biesse Group: gruppo a controllo familiare fondato nel 2010 a Treviolo. Fondatore Stefano Belussi, struttura societaria, governance, certificazioni e presidi operativi in Campania e Sardegna.',
          'Biesse Group: a family-controlled group founded in 2010 in Treviolo. Founder Stefano Belussi, corporate structure, governance, certifications and operating hubs in Campania and Sardinia.',
        ),
      },
      cosaFacciamo: {
        title: t('Cosa Facciamo', 'What We Do'),
        description: t(
          'EPC chiavi in mano, piano rateale diretto fino a 60 mesi e manutenzione O&M decennale per impianti fotovoltaici industriali e commerciali da 20kW a 2MW.',
          'Turnkey EPC, direct instalment plan up to 60 months and ten-year O&M maintenance for 20kW to 2MW industrial and commercial solar plants.',
        ),
      },
      portafoglio: {
        title: t('Portafoglio Impianti', 'Plant Portfolio'),
        description: t(
          `Oltre ${m.installedMW} MW di impianti fotovoltaici industriali e commerciali installati in Italia. Esplora il portafoglio per regione e settore.`,
          `Over ${m.installedMW} MW of industrial and commercial solar plants installed across Italy. Explore the portfolio by region and sector.`,
        ),
      },
      investorRelations: {
        title: t('Investor Relations', 'Investor Relations'),
        description: t(
          'Comunicazione finanziaria di Biesse Group: investment thesis, Green Bond, bilanci e contatti per la comunità finanziaria.',
          'Biesse Group financial communication: investment thesis, Green Bond, financial statements and contacts for the financial community.',
        ),
      },
      sostenibilita: {
        title: t('Sostenibilità', 'Sustainability'),
        description: t(
          `L’impatto ambientale, sociale e di governance di Biesse Group: oltre ${m.installedMW} MW di rinnovabile su coperture esistenti, zero consumo di suolo e accesso alla transizione per le PMI.`,
          `Biesse Group’s environmental, social and governance impact: over ${m.installedMW} MW of renewables on existing rooftops, zero land use and access to the transition for SMEs.`,
        ),
      },
      contatti: {
        title: t('Contatti', 'Contact'),
        description: t(
          'Contatta Biesse Group per qualsiasi richiesta o informazione. Sede legale a Treviolo (BG), presidi a San Gregorio Magno (SA), Assemini (CA) e Sassari (SS).',
          'Contact Biesse Group for any request or information. Registered office in Treviolo (BG), hubs in San Gregorio Magno (SA), Assemini (CA) and Sassari (SS).',
        ),
      },
    },

    /* Navbar */
    nav: {
      homeAria: t('Biesse Group, Home', 'Biesse Group, Home'),
      openMenu: t('Apri menu', 'Open menu'),
      closeMenu: t('Chiudi menu', 'Close menu'),
      links: [
        { label: t('Home', 'Home'), href: lp('/') },
        {
          label: t('Chi Siamo', 'About Us'),
          href: lp('/chi-siamo'),
          sections: [
            { label: t('Struttura societaria', 'Corporate structure'), href: lp('/chi-siamo#struttura') },
            { label: t('Governance', 'Governance'), href: lp('/chi-siamo#governance') },
            { label: t('Certificazioni', 'Certifications'), href: lp('/chi-siamo#certificazioni') },
            { label: t('Sedi', 'Locations'), href: lp('/chi-siamo#sedi') },
          ],
        },
        {
          label: t('Cosa Facciamo', 'What We Do'),
          href: lp('/cosa-facciamo'),
          sections: [
            { label: t('EPC: Chiavi in mano', 'EPC: Turnkey'), href: lp('/cosa-facciamo#epc') },
            { label: t('Piano rateale diretto', 'Direct instalment plan'), href: lp('/cosa-facciamo#piano-rateale') },
            { label: t('O&M: Manutenzione decennale', 'O&M: Ten-year maintenance'), href: lp('/cosa-facciamo#om') },
            { label: t('Il vantaggio per la tua azienda', 'The advantage for your business'), href: lp('/cosa-facciamo#vantaggi') },
            { label: t('Confronto tra soluzioni', 'Comparison of solutions'), href: lp('/cosa-facciamo#confronto') },
          ],
        },
        { label: t('Portafoglio', 'Portfolio'), href: lp('/portafoglio') },
        {
          label: t('Investor Relations', 'Investor Relations'),
          href: lp('/investor-relations'),
          sections: [
            { label: t('Perché investire', 'Why invest'), href: lp('/investor-relations#perche-investire') },
            { label: t('Green Bond', 'Green Bond'), href: lp('/investor-relations#green-bond') },
            { label: t('Bilanci e note integrative', 'Financial statements & notes'), href: lp('/investor-relations#bilanci') },
            { label: t('Comunicati ufficiali', 'Official releases'), href: lp('/investor-relations#comunicati') },
            { label: t('Contatti IR', 'IR contacts'), href: lp('/investor-relations#contatti-ir') },
          ],
        },
        {
          label: t('Sostenibilità', 'Sustainability'),
          href: lp('/sostenibilita'),
          sections: [
            { label: t('Impatto', 'Impact'), href: lp('/sostenibilita#impatto') },
            { label: t('Approccio ESG', 'ESG approach'), href: lp('/sostenibilita#esg') },
          ],
        },
        { label: t('Contatti', 'Contact'), href: lp('/contatti') },
      ],
    },

    /* Selettore lingua */
    langSwitcher: {
      groupLabel: t('Lingua', 'Language'),
      it: t('Italiano', 'Italian'),
      en: t('Inglese', 'English'),
    },

    /* Home — Hero */
    hero: {
      titleLead: t('Fotovoltaico industriale e commerciale.', 'Industrial and commercial solar power.'),
      titleAccent: t('Chiavi in mano.', 'Turnkey.'),
      paragraph: t(
        'Progettiamo, installiamo e gestiamo impianti da 20kW a 2MW per PMI industriali e commerciali, con piano rateale diretto fino a 60 mesi senza ricorso al sistema bancario.',
        'We design, install and manage 20kW to 2MW plants for industrial and commercial SMEs, with a direct instalment plan of up to 60 months and no need for the banking system.',
      ),
      stats: [
        { value: `${m.installedMW}`, unit: t('MW', 'MW'), label: t('progettati e installati', 'designed and installed') },
        { value: `${m.yearsActive}`, unit: t('anni', 'years'), label: t('di attività', 'in business') },
        { value: `${m.clients}`, unit: t('clienti', 'clients'), label: t('in O&M attiva', 'under active O&M') },
        { value: `${SEDI.length}`, unit: t('sedi', 'offices'), label: t('operative', 'operational') },
      ],
    },

    /* Home — Chi Siamo */
    chiSiamoHome: {
      eyebrow: t('Chi Siamo', 'About Us'),
      titleLine1: t('Biesse Group.', 'Biesse Group.'),
      titleLine2: t('Gruppo a controllo familiare dal 2010.', 'A family-controlled group since 2010.'),
      paragraph: t(
        'Dal 2010 Biesse Group affianca le PMI industriali e commerciali nella transizione energetica, progettando, realizzando e gestendo impianti fotovoltaici chiavi in mano con un modello imprenditoriale a controllo familiare.',
        'Since 2010 Biesse Group has supported industrial and commercial SMEs through the energy transition, designing, building and managing turnkey solar plants with a family-controlled entrepreneurial model.',
      ),
      founderNote: t(
        'Fondata da Stefano Belussi (Chairman & CEO). Sede: Via Piave 41, Treviolo (BG). Presidi operativi a San Gregorio Magno (SA), Assemini (CA) e Sassari (SS).',
        'Founded by Stefano Belussi (Chairman & CEO). Head office: Via Piave 41, Treviolo (BG). Operating hubs in San Gregorio Magno (SA), Assemini (CA) and Sassari (SS).',
      ),
      quickAccess: [
        {
          title: t('Cosa Facciamo', 'What We Do'),
          desc: t('EPC · Piano rateale · O&M decennale', 'EPC · Instalment plan · Ten-year O&M'),
          href: lp('/cosa-facciamo'),
        },
        {
          title: t('Portafoglio Impianti', 'Plant Portfolio'),
          desc: t(
            `${m.installedMW} MW progettati e installati · per regione e settore`,
            `${m.installedMW} MW designed and installed · by region and sector`,
          ),
          href: lp('/portafoglio'),
        },
        {
          title: t('Il Gruppo', 'The Group'),
          desc: t(
            'Biesse Holding Gest Capital · Elettra 3 · Biesse Holding',
            'Biesse Holding Gest Capital · Elettra 3 · Biesse Holding',
          ),
          href: lp('/chi-siamo'),
        },
      ],
    },

    /* Home — Services */
    servicesHome: {
      eyebrow: t('Cosa Facciamo', 'What We Do'),
      titleLine1: t('Tre servizi integrati.', 'Three integrated services.'),
      titleLine2: t('Un unico interlocutore.', 'One single partner.'),
    },

    /* Servizi condivisi (home + pagina Cosa Facciamo) */
    services: [
      {
        n: '01',
        anchor: 'epc',
        title: t('EPC: Chiavi in mano', 'EPC: Turnkey'),
        desc: t(
          'Impianti fotovoltaici industriali e commerciali da 20kW a 2MW. Coperture capannoni, pensiline, cabine in media tensione. Team interno con competenze di sviluppo, progettazione e installazione.',
          'Industrial and commercial solar plants from 20kW to 2MW. Warehouse roofs, canopies, medium-voltage substations. In-house team covering development, design and installation.',
        ),
      },
      {
        n: '02',
        anchor: 'piano-rateale',
        title: t('Piano rateale diretto', 'Direct instalment plan'),
        desc: t(
          'Il cliente paga in rate mensili fino a 60 mesi senza coinvolgere la propria banca, senza merito creditizio, senza interessi e senza segnalazione in Centrale Rischi.',
          'The client pays in monthly instalments over up to 60 months without involving their bank, with no credit assessment, no interest and no reporting to the central credit register.',
        ),
      },
      {
        n: '03',
        anchor: 'om',
        title: t('O&M: Manutenzione decennale', 'O&M: Ten-year maintenance'),
        desc: t(
          "Contratto decennale firmato contestualmente all'EPC. Monitoraggio h24, controllo remoto del rendimento, intervento garantito entro 48 ore su tutto il territorio nazionale.",
          'A ten-year contract signed alongside the EPC. 24/7 monitoring, remote performance control and guaranteed response within 48 hours nationwide.',
        ),
      },
    ],

    /* Gruppo / Struttura societaria */
    gruppo: {
      eyebrow: t('Struttura Societaria', 'Corporate Structure'),
      title: t('Il Gruppo Biesse', 'The Biesse Group'),
      lead: t(
        "Una struttura integrata composta da una holding capogruppo, una società operativa EPC General Contractor e una holding patrimoniale. Tre società, competenze complementari, un'unica visione industriale.",
        'An integrated structure made up of a parent holding company, an EPC General Contractor operating company and an asset holding company. Three companies, complementary skills, one industrial vision.',
      ),
      entities: [
        {
          eyebrow: t('Holding capogruppo', 'Parent holding company'),
          name: 'Biesse Holding Gest Capital S.p.A.',
          desc: t(
            'Coordina le società del Gruppo, ne supporta lo sviluppo strategico e ne accompagna la crescita attraverso una gestione integrata delle attività.',
            'Coordinates the Group companies, supports their strategic development and drives their growth through integrated management of operations.',
          ),
          featured: true,
        },
        {
          eyebrow: t('Società operativa · EPC General Contractor', 'Operating company · EPC General Contractor'),
          name: 'Elettra 3 S.r.l.',
          desc: t(
            "Società operativa del Gruppo specializzata nella progettazione, realizzazione e manutenzione di impianti fotovoltaici chiavi in mano per imprese. È il soggetto che stipula e gestisce i contratti EPC con i clienti.",
            'The Group operating company specialised in the design, construction and maintenance of turnkey solar plants for businesses. It is the entity that signs and manages EPC contracts with clients.',
          ),
          featured: false,
        },
        {
          eyebrow: t('Holding patrimoniale', 'Asset holding company'),
          name: 'Biesse Holding S.r.l.',
          desc: t(
            'Gestisce gli asset patrimoniali del Gruppo e supporta le attività operative attraverso la gestione degli immobili e delle risorse strategiche.',
            'Manages the Group assets and supports operations through the management of properties and strategic resources.',
          ),
          featured: false,
        },
      ],
    },

    /* Home — Investor Relations */
    investorHome: {
      eyebrow: t('Investor Relations', 'Investor Relations'),
      title: t(
        'Comunicazione finanziaria di qualità per gli investitori.',
        'Quality financial communication for investors.',
      ),
      quote: t(
        "«L'attività di Investor Relations di Biesse Group ha l'obiettivo di garantire una comunicazione finanziaria di qualità, essenziale per instaurare un rapporto fiduciario, continuativo e costruttivo con la comunità finanziaria.»",
        '“Biesse Group’s Investor Relations activity aims to ensure quality financial communication, essential to building a trusting, ongoing and constructive relationship with the financial community.”',
      ),
      greenBondLabel: t('Green Bond', 'Green Bond'),
      sectionsLabel: t('Sezioni disponibili', 'Available sections'),
      bonds: [
        { label: t('1ª · Marzo 2021', '1st · March 2021'), rate: translateRate(lang, '6,65%'), status: t('Rimborsato', 'Repaid'), active: false },
        { label: t('2ª · 2024 · €500.000', '2nd · 2024 · €500,000'), rate: translateRate(lang, '7,00%'), status: t('In corso', 'Ongoing'), active: true },
      ],
    },

    /* Sezioni IR visibili (home + pagina IR) */
    irVisible: [
      { title: t('Perché investire in Biesse', 'Why invest in Biesse'), desc: t('Investment thesis, modello, track record', 'Investment thesis, model, track record'), href: '#perche-investire' },
      { title: t('Green Bond', 'Green Bond'), desc: t('6,65% 2021 (rimborsato) · 7,00% 2024 €500k in corso', '6.65% 2021 (repaid) · 7.00% 2024 €500k ongoing'), href: '#green-bond' },
      { title: t('Bilanci e note integrative', 'Financial statements & notes'), desc: t('PDF consultabili · esercizio 2025 per ogni società', 'Viewable PDFs · FY 2025 for each company'), href: '#bilanci' },
      { title: t('Comunicati ufficiali', 'Official releases'), desc: t('Comunicati societari suddivisi per anno', 'Company releases grouped by year'), href: '#comunicati' },
      { title: t('Contatti IR', 'IR contacts'), desc: t(`${COMPANY.email} · Ref. ${COMPANY.founder}`, `${COMPANY.email} · Ref. ${COMPANY.founder}`), href: '#contatti-ir' },
    ],

    /* Footer */
    footer: {
      columns: [
        {
          title: t('Azienda', 'Company'),
          items: [
            { label: t('Chi Siamo', 'About Us'), href: lp('/chi-siamo') },
            { label: t('Governance', 'Governance'), href: lp('/chi-siamo#governance') },
            { label: t('Certificazioni', 'Certifications'), href: lp('/chi-siamo#certificazioni') },
            { label: t('Sostenibilità', 'Sustainability'), href: lp('/sostenibilita') },
          ],
        },
        {
          title: t('Servizi', 'Services'),
          items: [
            { label: t('Modello di Business', 'Business Model'), href: lp('/cosa-facciamo') },
            { label: t('EPC', 'EPC'), href: lp('/cosa-facciamo#epc') },
            { label: t('Manutenzione O&M', 'O&M Maintenance'), href: lp('/cosa-facciamo#om') },
            { label: t('Portafoglio', 'Portfolio'), href: lp('/portafoglio') },
          ],
        },
        {
          title: t('Investitori', 'Investors'),
          items: [
            { label: t('Investor Relations', 'Investor Relations'), href: lp('/investor-relations') },
            { label: t('Green Bond', 'Green Bond'), href: lp('/investor-relations#green-bond') },
            { label: t('Bilanci', 'Financial statements'), href: lp('/investor-relations#bilanci') },
            { label: t('Comunicati', 'Official releases'), href: lp('/investor-relations#comunicati') },
          ],
        },
      ],
      sedi: [
        { label: t('Sede legale e commerciale', 'Registered & commercial office'), lines: ['Via Piave 41, 24048 Treviolo (BG)', COMPANY.phone], isHead: true },
        { label: t('Presidio Sud', 'Southern hub'), lines: ['Via Mataruso 7', '84020 San Gregorio Magno (SA)'], isHead: false },
        { label: t('Presidio Sardegna Sud', 'South Sardinia hub'), lines: ['Zona Ind. Macchiareddu Strada 4 SNC', '09032 Assemini (CA)'], isHead: false },
        { label: t('Presidio Sardegna Nord', 'North Sardinia hub'), lines: ['Via Paolo De Falcos SNC', '07100 Sassari (SS)'], isHead: false },
      ],
      social: {
        eyebrow: t('Il sociale', 'Social commitment'),
        title: t('Il nostro aiuto nel sociale', 'Our commitment to social causes'),
        intro: t(
          'Dal 2011 Biesse Group è partner di NiCha Onlus, associazione che aiuta i bambini con sindrome di Down in Perù.',
          'Since 2011, Biesse Group has partnered with NiCha Onlus, an association supporting children with Down syndrome in Peru.',
        ),
        body: t(
          'Perché il sociale? Perché finanziare dei progetti? Non possiamo dare una risposta a queste domande; di sicuro ci fa molto piacere vedere il sorriso che l’associazione regala ai bambini attraverso il proprio lavoro e impegno.',
          'Why social causes? Why fund projects? We cannot give a definitive answer to these questions; we simply take great joy in seeing the smiles the association brings to children through its work and commitment.',
        ),
        closing: t(
          'Se vuoi aiutare anche tu, fallo: un sorriso non ha prezzo.',
          'If you would like to help too, do it: a smile is priceless.',
        ),
        cta: 'nichaonlus.org',
        url: 'https://nichaonlus.org',
      },
      madeBy: t('Realizzato da', 'Made by'),
      madeByAria: t('Realizzato da Pota Studio', 'Made by Pota Studio'),
      privacy: t('Privacy Policy', 'Privacy Policy'),
      cookie: t('Cookie Policy', 'Cookie Policy'),
    },

    /* Pagina Chi Siamo */
    chiSiamoPage: {
      heroEyebrow: t('Chi Siamo', 'About Us'),
      heroTitle: t('Biesse Group. Gruppo a controllo familiare dal 2010.', 'Biesse Group. A family-controlled group since 2010.'),
      heroLead: t(
        'Dal 2010 Biesse Group affianca le PMI industriali e commerciali nella transizione energetica, progettando, realizzando e gestendo impianti fotovoltaici chiavi in mano con un modello imprenditoriale a controllo familiare.',
        'Since 2010 Biesse Group has supported industrial and commercial SMEs through the energy transition, designing, building and managing turnkey solar plants with a family-controlled entrepreneurial model.',
      ),
      founderEyebrow: t('Il fondatore', 'The founder'),
      founderTitle: t('Una visione imprenditoriale indipendente', 'An independent entrepreneurial vision'),
      founderP1: t(
        `${COMPANY.founder} (Fondatore, Chairman e CEO) guida il Gruppo dalla nascita nel ${COMPANY.founded}. La filosofia imprenditoriale è semplice: rendere la transizione energetica accessibile alle PMI, anche a quelle escluse dal credito bancario tradizionale.`,
        `${COMPANY.founder} (Founder, Chairman and CEO) has led the Group since its foundation in ${COMPANY.founded}. The entrepreneurial philosophy is simple: to make the energy transition accessible to SMEs, including those excluded from traditional bank lending.`,
      ),
      founderP2: t(
        "I valori del Gruppo (indipendenza, continuità del servizio e responsabilità verso il cliente per l'intero ciclo di vita dell'impianto) si traducono in un modello integrato che unisce competenze EPC, finanziamento diretto e manutenzione decennale.",
        'The Group’s values — independence, service continuity and responsibility to the client throughout the plant’s entire life cycle — translate into an integrated model that combines EPC expertise, direct financing and ten-year maintenance.',
      ),
      governanceEyebrow: t('Governance', 'Governance'),
      governanceTitle: t('Consiglio di Amministrazione e Collegio Sindacale', 'Board of Directors and Board of Statutory Auditors'),
      governanceLead: t(
        'Composizione del Consiglio di Amministrazione e del Collegio Sindacale del Gruppo.',
        'Composition of the Group’s Board of Directors and Board of Statutory Auditors.',
      ),
      governance: [
        { role: t('Chairman & CEO', 'Chairman & CEO'), name: 'Stefano Belussi', detail: t('Fondatore del Gruppo.', 'Founder of the Group.'), body: t('Founder e azionista di riferimento, guida la strategia industriale e finanziaria del Gruppo.', 'Founder and reference shareholder, he leads the Group’s industrial and financial strategy.') },
        { role: t('Presidente del Collegio Sindacale', 'Chair of the Board of Statutory Auditors'), name: 'Marcella Martinelli', detail: '', body: t('Presiede l\u2019organo di controllo, vigila sull\u2019osservanza della legge e dello statuto e sui principi di corretta amministrazione.', 'Chairs the control body, overseeing compliance with the law and the bylaws and with the principles of sound administration.') },
        { role: t('Membro del Collegio Sindacale', 'Member of the Board of Statutory Auditors'), name: 'Denis Rota', detail: '', body: t('Sindaco effettivo, componente dell\u2019organo di controllo del Gruppo.', 'Standing auditor, member of the Group’s control body.') },
        { role: t('Membro del Collegio Sindacale', 'Member of the Board of Statutory Auditors'), name: 'Ermanno D\u2019Ignazio', detail: '', body: t('Sindaco effettivo, componente dell\u2019organo di controllo del Gruppo.', 'Standing auditor, member of the Group’s control body.') },
      ],
      certEyebrow: t('Certificazioni', 'Certifications'),
      certTitle: t('Qualità e solidità certificate', 'Certified quality and soundness'),
      certDownloadLabel: t('Scarica il certificato', 'Download certificate'),
      certifications: CERTIFICATIONS.map((c) => ({
        name: c.name,
        tag: c.name === 'ISO 9001' ? t('Qualità', 'Quality') : t('Finanza', 'Finance'),
        detail:
          c.name === 'ISO 9001'
            ? t('Elettra 3 S.r.l., certificazione 2024', 'Elettra 3 S.r.l., 2024 certification')
            : t('Due emissioni collocate (2021, 2024)', 'Two issues placed (2021, 2024)'),
        file: c.fileId ? pdfDownloadUrl(c.fileId) : undefined,
        fileAria: t(`Scarica il certificato ${c.name} (PDF)`, `Download the ${c.name} certificate (PDF)`),
      })),
      sediEyebrow: t('Sedi', 'Locations'),
      sediTitle: t('Tre presidi sul territorio nazionale', 'Three hubs across Italy'),
      sedi: SEDI.map((s) => ({
        city: s.city,
        address: s.address,
        role:
          s.role === 'Sede legale e commerciale'
            ? t('Sede legale e commerciale', 'Registered & commercial office')
            : s.role === 'Presidio Sud'
              ? t('Presidio Sud', 'Southern hub')
              : s.role === 'Presidio Sardegna Sud'
                ? t('Presidio Sardegna Sud', 'South Sardinia hub')
                : t('Presidio Sardegna Nord', 'North Sardinia hub'),
      })),
    },

    /* Pagina Cosa Facciamo */
    cosaFacciamoPage: {
      heroEyebrow: t('Cosa Facciamo', 'What We Do'),
      heroTitle: t('Tre servizi integrati. Un unico interlocutore.', 'Three integrated services. One single partner.'),
      heroLead: t(
        'Progettiamo, installiamo e manuteniamo impianti fotovoltaici industriali e commerciali da 20kW a 2MW, dalla copertura del capannone fino alla manutenzione decennale — con piano rateale diretto fino a 60 mesi, senza ricorrere al sistema bancario.',
        'We design, install and maintain industrial and commercial solar plants from 20kW to 2MW, from the warehouse roof to ten-year maintenance — with a direct instalment plan of up to 60 months and no recourse to the banking system.',
      ),
      servicesEyebrow: t('I servizi', 'The services'),
      servicesTitle: t('Sviluppo, finanza e manutenzione sotto lo stesso tetto', 'Development, finance and maintenance under one roof'),
      servicesLead: t(
        'Un solo contratto, un solo referente: il cliente non coordina fornitori diversi.',
        'One contract, one point of contact: the client does not coordinate different suppliers.',
      ),
      vantaggiEyebrow: t('Il valore per il cliente', 'Value for the client'),
      vantaggiTitle: t('Il Vantaggio per la Tua Azienda', 'The Advantage for Your Business'),
      vantaggiLead: t(
        "Il piano rateale diretto è pensato per le PMI: nessun anticipo bancario, un unico interlocutore per tutto il ciclo di vita dell'impianto.",
        'The direct instalment plan is built for SMEs: no bank down payment, one single partner across the plant’s entire life cycle.',
      ),
      vantaggi: [
        { title: t('Nessun anticipo bancario', 'No bank down payment'), desc: t('Un acconto alla firma del contratto. Il resto si paga in comode rate mensili, fino a 59 rate, senza impegnare le tue linee di credito bancarie.', 'A deposit on signing the contract. The rest is paid in easy monthly instalments, up to 59 of them, without tying up your bank credit lines.') },
        { title: t('Rata fissa, nessuna sorpresa', 'Fixed instalment, no surprises'), desc: t('Sai esattamente quanto pagherai ogni mese per tutta la durata del piano: nessun interesse, nessuna variazione legata ai tassi di mercato.', 'You know exactly how much you will pay each month for the whole plan: no interest, no changes tied to market rates.') },
        { title: t('Si ripaga con il risparmio in bolletta', 'It pays for itself through bill savings'), desc: t("Il risparmio generato dall'autoconsumo copre in buona parte la rata mensile: l'impianto si autofinanzia nel tempo.", 'The savings generated by self-consumption cover much of the monthly instalment: the plant finances itself over time.') },
        { title: t('Nessuna banca coinvolta', 'No bank involved'), desc: t('Il piano rateale diretto non richiede istruttoria bancaria, non genera debito iscritto in Centrale Rischi e non richiede garanzie patrimoniali.', 'The direct instalment plan requires no bank underwriting, creates no debt recorded in the central credit register and requires no asset guarantees.') },
        { title: t("L'impianto è tuo, non in affitto", 'The plant is yours, not rented'), desc: t("A differenza del noleggio operativo, alla fine del piano rateale l'impianto diventa di piena proprietà dell'azienda, senza riscatto aggiuntivo da pagare.", 'Unlike operating leases, at the end of the instalment plan the plant becomes fully owned by the company, with no extra buyout to pay.') },
        { title: t('Un solo interlocutore per tutto il ciclo di vita', 'One partner for the whole life cycle'), desc: t("Dalla progettazione alla manutenzione decennale, Biesse segue l'impianto per oltre 10 anni: zero pensieri operativi per l'azienda.", 'From design to ten-year maintenance, Biesse looks after the plant for over 10 years: zero operational worries for the company.') },
      ],
      confrontoEyebrow: t('Confronto', 'Comparison'),
      confrontoTitle: t('Piano Rateale Diretto vs Altre Soluzioni', 'Direct Instalment Plan vs Other Solutions'),
      confrontoLead: t(
        'Come si posiziona il piano rateale diretto rispetto al noleggio operativo e al finanziamento bancario tradizionale.',
        'How the direct instalment plan compares with operating leases and traditional bank financing.',
      ),
      confronto: {
        caption: t(
          'Confronto tra Piano Rateale Diretto Biesse, Noleggio Operativo e Finanziamento Bancario',
          'Comparison of the Biesse Direct Instalment Plan, Operating Lease and Bank Financing',
        ),
        voce: t('Voce', 'Item'),
        columns: [
          t('Piano Rateale Diretto Biesse', 'Biesse Direct Instalment Plan'),
          t('Noleggio Operativo', 'Operating Lease'),
          t('Finanziamento Bancario', 'Bank Financing'),
        ],
        rows: [
          { voce: t('Istruttoria bancaria', 'Bank underwriting'), values: [t('No', 'No'), t('Talvolta', 'Sometimes'), t('Sì', 'Yes')] },
          { voce: t('Debito in Centrale Rischi', 'Debt in the credit register'), values: [t('No', 'No'), t('No', 'No'), t('Sì', 'Yes')] },
          { voce: t("Proprietà dell'impianto", 'Plant ownership'), values: [t('Sì, a fine piano', 'Yes, at the end of the plan'), t('No, resta al noleggiante', 'No, stays with the lessor'), t('Sì, da subito', 'Yes, from the start')] },
          { voce: t('Interessi', 'Interest'), values: [t('Zero', 'Zero'), t('Incluso nel canone', 'Included in the fee'), t('Sì', 'Yes')] },
          { voce: t('Manutenzione inclusa', 'Maintenance included'), values: [t('Sì, 10 anni', 'Yes, 10 years'), t('Sì, per durata contratto', 'Yes, for the contract term'), t('No, a carico del cliente', 'No, borne by the client')] },
        ],
      },
      processEyebrow: t('Come lavoriamo', 'How we work'),
      processTitle: t('Dal sopralluogo alla manutenzione decennale', 'From site survey to ten-year maintenance'),
      process: [
        { n: '01', title: t('Sopralluogo e progetto', 'Survey and design'), desc: t('Analisi dei consumi, sopralluogo tecnico sulla copertura e progettazione dell’impianto su misura.', 'Consumption analysis, technical roof survey and tailor-made plant design.') },
        { n: '02', title: t('Offerta e piano rateale', 'Offer and instalment plan'), desc: t('Proposta chiavi in mano con piano rateale diretto: nessuna banca, nessun merito creditizio.', 'Turnkey proposal with a direct instalment plan: no bank, no credit assessment.') },
        { n: '03', title: t('Costruzione EPC', 'EPC construction'), desc: t('Installazione gestita interamente dal team interno: sviluppo, project management e cantiere.', 'Installation managed entirely by the in-house team: development, project management and site works.') },
        { n: '04', title: t('Allaccio e collaudo', 'Grid connection and testing'), desc: t('Connessione alla rete, pratiche GSE e collaudo dell’impianto pronto a produrre.', 'Grid connection, GSE paperwork and commissioning of the plant ready to produce.') },
        { n: '05', title: t('O&M decennale', 'Ten-year O&M'), desc: t('Monitoraggio h24 e manutenzione garantita per 10 anni, con intervento entro 48 ore.', '24/7 monitoring and guaranteed maintenance for 10 years, with response within 48 hours.') },
      ],
    },

    /* Pagina Contatti */
    contattiPage: {
      heroEyebrow: t('Contatti', 'Contact'),
      heroTitle: t('Parliamo.', 'Let’s talk.'),
      heroLead: t(
        'Siamo a disposizione per qualsiasi richiesta o informazione. Scrivici o chiamaci: ti risponderemo il prima possibile.',
        'We are here for any request or information. Write to us or call: we will get back to you as soon as possible.',
      ),
      directLabel: t('Contatti diretti', 'Direct contacts'),
      sediLabel: t('Sedi', 'Locations'),
      sedi: SEDI.map((s) => ({
        address: s.address,
        city: s.city,
        role:
          s.role === 'Sede legale e commerciale'
            ? t('Sede legale e commerciale', 'Registered & commercial office')
            : s.role === 'Presidio Sud'
              ? t('Presidio Sud', 'Southern hub')
              : s.role === 'Presidio Sardegna Sud'
                ? t('Presidio Sardegna Sud', 'South Sardinia hub')
                : t('Presidio Sardegna Nord', 'North Sardinia hub'),
        note:
          s.note === 'Quartier generale del Gruppo'
            ? t('Quartier generale del Gruppo', 'Group headquarters')
            : s.note === 'Copertura Centro-Sud Italia'
              ? t('Copertura Centro-Sud Italia', 'Central-Southern Italy coverage')
              : s.note === 'Copertura Sardegna meridionale'
                ? t('Copertura Sardegna meridionale', 'Southern Sardinia coverage')
                : t('Copertura Sardegna settentrionale', 'Northern Sardinia coverage'),
      })),
    },

    /* Pagina Investor Relations */
    investorPage: {
      heroEyebrow: t('Investor Relations', 'Investor Relations'),
      heroTitle: t('Comunicazione finanziaria di qualità per gli investitori.', 'Quality financial communication for investors.'),
      intro: t(
        "L'attività di Investor Relations di Biesse Group ha l'obiettivo di garantire una comunicazione finanziaria di qualità, essenziale per instaurare un rapporto fiduciario, continuativo e costruttivo con la comunità finanziaria, favorendo una corretta comprensione del modello di business, dei risultati e delle prospettive del Gruppo.",
        'Biesse Group’s Investor Relations activity aims to ensure quality financial communication, essential to building a trusting, ongoing and constructive relationship with the financial community, fostering a correct understanding of the Group’s business model, results and outlook.',
      ),
      thesisEyebrow: t('Perché investire in Biesse', 'Why invest in Biesse'),
      thesisTitle: t('Investment thesis', 'Investment thesis'),
      thesis: [
        { title: t('Mercato in crescita', 'Growing market'), desc: t('Il segmento fotovoltaico C&I italiano cresce strutturalmente: la transizione energetica delle PMI vale oltre 2 GW/anno di nuova capacità.', 'The Italian C&I solar segment is growing structurally: the SME energy transition is worth over 2 GW/year of new capacity.') },
        { title: t('Modello differenziato', 'Differentiated model'), desc: t('Unico operatore che serve PMI senza merito creditizio con piano rateale diretto: un posizionamento senza reali concorrenti diretti sul mercato italiano.', 'The only operator serving SMEs with no credit assessment through a direct instalment plan: a positioning with no real direct competitors in the Italian market.') },
        { title: t('Asset ricorrenti', 'Recurring assets'), desc: t('Ogni installazione genera un portafoglio di crediti rateizzati e un backlog di manutenzione decennale contrattualizzato.', 'Each installation generates a portfolio of instalment receivables and a contracted ten-year maintenance backlog.') },
        { title: t('Track record', 'Track record'), desc: t(`${m.installedMW} MW progettati e installati in Italia dal ${COMPANY.founded}. ${m.clients} clienti in manutenzione O&M attiva.`, `${m.installedMW} MW designed and installed in Italy since ${COMPANY.founded}. ${m.clients} clients under active O&M maintenance.`) },
        { title: t('Crescita Patrimoniale', 'Equity growth'), desc: t('Patrimonio netto e utili in crescita, emissione e collocamento di Green Bond.', 'Growing equity and profits, issuance and placement of Green Bonds.') },
      ],
      greenBondEyebrow: t('Green Bond', 'Green Bond'),
      greenBondTitle: t('Due emissioni a sostegno della transizione', 'Two issues supporting the transition'),
      greenBonds: GREEN_BONDS.map((b, i) => ({
        emission: i === 0 ? t('1ª emissione', '1st issue') : t('2ª emissione', '2nd issue'),
        date: translateDate(lang, b.date),
        amount: translateAmount(lang, b.amount),
        rate: translateRate(lang, b.rate),
        status:
          b.status === '36 mesi · Rimborsato'
            ? t('36 mesi · Rimborsato', '36 months · Repaid')
            : t('5 anni · In corso', '5 years · Ongoing'),
        active: b.active,
      })),
      greenBondDocumentsTitle: t('Documentazione Green Bond', 'Green Bond documents'),
      greenBondDocuments: GREEN_BOND_DOCUMENTS.map((document) => {
        const title =
          document.key === 'subscription'
            ? t('Modulo di sottoscrizione e condizioni definitive', 'Subscription form and final terms')
            : document.key === 'information'
              ? t('Nota informativa Green Bond', 'Green Bond information memorandum')
              : document.key === 'programme'
                ? t('Programma di emissione e collocamento Green Bond 2024–2029', 'Green Bond 2024–2029 issuance and placement programme')
                : t('Regolamento del prestito obbligazionario', 'Bond loan regulations');
        return {
          title,
          date: translateDate(lang, document.date),
          file: pdfDownloadUrl(document.id),
          aria: t(`Scarica ${title} (PDF)`, `Download ${title} (PDF)`),
        };
      }),
      bilanciEyebrow: t('Bilanci', 'Financial statements'),
      bilanciTitle: t('Bilanci e note integrative', 'Financial statements and explanatory notes'),
      bilanciYearLabel: (year: string) => t(`Esercizio ${year}`, `FY ${year}`),
      bilancio: t('Bilancio', 'Financial statements'),
      nota: t('Nota integrativa', 'Explanatory notes'),
      bilancioAria: (year: string, entity: string) => t(`Scarica il bilancio ${year} di ${entity} (PDF)`, `Download the ${year} financial statements of ${entity} (PDF)`),
      notaAria: (year: string, entity: string) => t(`Scarica la nota integrativa ${year} di ${entity} (PDF)`, `Download the ${year} explanatory notes of ${entity} (PDF)`),
      bilanci: BILANCI.map((g) => ({
        year: g.year,
        entities: g.entities.map((e) => ({
          entity: e.entity,
          bilancio: pdfDownloadUrl(e.bilancio),
          nota: pdfDownloadUrl(e.nota),
        })),
      })),
      comunicatiEyebrow: t('Comunicati ufficiali', 'Official releases'),
      comunicatiTitle: t('Comunicati finanziari ufficiali', 'Official financial releases'),
      comunicati: COMUNICATI.map((g) => ({
        year: g.year,
        items: g.items.map((it) => ({
          file: pdfDownloadUrl(it.file),
          period: translatePeriod(lang, it.period),
          date: translateDate(lang, it.date),
        })),
      })),
      comunicatoTitle: (period: string, year: string) => t(`Comunicato ${period} ${year}`, `${period} ${year} release`),
      comunicatoAria: (period: string, year: string) => t(`Scarica il comunicato ${period} ${year} (PDF)`, `Download the ${period} ${year} release (PDF)`),
      sectionsLabel: t('Sezioni disponibili', 'Available sections'),
      irContactsEyebrow: t('Contatti IR', 'IR contacts'),
      irContactsTitle: t("Parla con l'Investor Relations", 'Talk to Investor Relations'),
      emailLabel: t('Email', 'Email'),
      refLabel: t('Referente', 'Contact person'),
    },

    /* Pagina Portafoglio */
    portafoglioPage: {
      heroEyebrow: t('Portafoglio Impianti', 'Plant Portfolio'),
      heroTitle: t(`${m.installedMW}+ MW installati in tutta Italia.`, `${m.installedMW}+ MW installed across Italy.`),
      heroLead: t(
        'Un track record concreto di impianti fotovoltaici industriali e commerciali. Filtra per regione e settore per esplorare i lavori realizzati.',
        'A concrete track record of industrial and commercial solar plants. Filter by region and sector to explore the completed projects.',
      ),
      totals: [
        { value: `${m.installedMW}`, unit: t('MW', 'MW'), label: t('progettati e installati', 'designed and installed') },
        { value: `${m.omMW}`, unit: t('MW', 'MW'), label: t('in manutenzione attiva', 'under active maintenance') },
        { value: `${m.clients}`, unit: t('clienti', 'clients'), label: t('O&M decennale', 'ten-year O&M') },
      ],
      gridEyebrow: t('Impianti realizzati', 'Completed plants'),
      gridTitle: t('Esplora il portafoglio', 'Explore the portfolio'),
      gridLead: t(
        'Dati rappresentativi degli impianti EPC realizzati e in manutenzione O&M attiva.',
        'Representative data of EPC plants completed and under active O&M maintenance.',
      ),
    },

    /* Esploratore impianti + mappa */
    explorer: {
      all: t('Tutti', 'All'),
      regionLabel: t('Regione', 'Region'),
      sectorLabel: t('Settore', 'Sector'),
      mapLabel: t('Localizzazione sul territorio', 'Location across the country'),
      mapAria: t(
        'Mappa interattiva della distribuzione degli impianti Biesse Group in Italia',
        'Interactive map of the distribution of Biesse Group plants in Italy',
      ),
      legendActive: t('Regione con impianti', 'Region with plants'),
      legendSelected: t('Regione selezionata', 'Selected region'),
      countText: (n: number, kwp: string) =>
        t(
          `${n} ${n === 1 ? 'impianto' : 'impianti'} · ${kwp} kWp totali`,
          `${n} ${n === 1 ? 'plant' : 'plants'} · ${kwp} kWp total`,
        ),
      empty: t('Nessun impianto corrisponde ai filtri selezionati.', 'No plant matches the selected filters.'),
      cardAlt: (name: string, region: string) =>
        t(`Impianto fotovoltaico ${name} — ${region}`, `${name} solar plant — ${region}`),
      videoAria: (name: string) =>
        t(`Guarda il video del progetto ${name}`, `Watch the ${name} project video`),
      videoTitle: t('Il progetto in video', 'Project video'),
      videoLabel: (index: number) => t(`Video ${index}`, `Video ${index}`),
      closeVideo: t('Chiudi il video', 'Close video'),
      regionAria: (name: string, count: number, kwp: string) =>
        t(`${name}: ${count} impianti, ${kwp} kWp`, `${name}: ${count} plants, ${kwp} kWp`),
    },

    /* Pagina Sostenibilità */
    sostenibilitaPage: {
      heroEyebrow: t('Sostenibilità', 'Sustainability'),
      heroTitle: t('Energia pulita, zero consumo di suolo.', 'Clean energy, zero land consumption.'),
      heroLead: t(
        'Ogni impianto Biesse nasce su coperture e aree già edificate. La nostra sostenibilità è concreta e misurabile: capacità rinnovabile installata, CO₂ evitata, accesso alla transizione per le PMI.',
        'Every Biesse plant is built on roofs and already-developed areas. Our sustainability is concrete and measurable: installed renewable capacity, CO₂ avoided, access to the transition for SMEs.',
      ),
      impactEyebrow: t('Impatto', 'Impact'),
      impactTitle: t('I numeri della transizione', 'The numbers of the transition'),
      impact: [
        { value: `${m.installedMW}`, unit: t('MW', 'MW'), label: t('capacità rinnovabile installata', 'installed renewable capacity') },
        { value: `~${Math.round(m.co2Kt)}k`, unit: t('t/anno', 't/year'), label: t('CO₂ evitata stimata', 'estimated CO₂ avoided') },
        { value: `~${Math.round(m.energyGWh)}`, unit: t('GWh/anno', 'GWh/year'), label: t('energia pulita prodotta', 'clean energy produced') },
        { value: '100%', unit: '', label: t('impianti su coperture esistenti', 'plants on existing roofs') },
      ],
      impactFootnote: t(
        'Stime basate sul portafoglio impianti installato. CO₂ evitata calcolata sul mix energetico nazionale medio.',
        'Estimates based on the installed plant portfolio. CO₂ avoided calculated on the average national energy mix.',
      ),
      esgEyebrow: t('Approccio ESG', 'ESG approach'),
      esgTitle: t('Ambiente, Sociale, Governance', 'Environment, Social, Governance'),
      esgLead: t(
        'Tre dimensioni integrate nel modello di business, non un’iniziativa accessoria.',
        'Three dimensions integrated into the business model, not an add-on initiative.',
      ),
      esg: [
        { title: t('Ambiente', 'Environment'), desc: t('Solo impianti su coperture e aree già edificate: zero consumo di suolo agricolo. Materiali selezionati per riciclabilità a fine vita.', 'Only plants on roofs and already-developed areas: zero consumption of farmland. Materials selected for end-of-life recyclability.') },
        { title: t('Sociale', 'Social'), desc: t('Accesso alla transizione energetica per le PMI escluse dal credito bancario tradizionale, tramite il piano rateale diretto.', 'Access to the energy transition for SMEs excluded from traditional bank lending, through the direct instalment plan.') },
        { title: t('Governance', 'Governance'), desc: t('Struttura societaria trasparente e due Green Bond collocati, con reporting periodico verso la comunità finanziaria.', 'Transparent corporate structure and two Green Bonds placed, with periodic reporting to the financial community.') },
      ],
    },
  };
}

export type SiteContent = ReturnType<typeof getSiteContent>;
