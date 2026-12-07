/**
 * CLIENT EXPERIENCE — the logo cluster on the homepage ("Experience across industries").
 *
 * WHY: Stacy Kirk (24 Nov 2026): replace the wordy "Who we help" section with "industry and then start putting
 *   logos there ... just a visual, like boom, boom, look at all of these".
 *
 * SOURCES (no new client relationships are claimed here):
 *   - `logo` records: client logos ALREADY PUBLISHED in the client strip on qualityworkscg.com (files copied
 *     to public/clients/ from wp-content/uploads, retrieved 25 Nov 2026). Logo-use approval for the new site
 *     still needs confirming (docs/17 §6). The sales-deck logo sheet in Canva (mentioned by Stacy) should
 *     replace or extend this list.
 *   - case-study clients: official logos downloaded from each company's own website or the qualitywatcher.ai
 *     client strip (26 Nov 2026): Truist, Swagbucks, WSSC Water; full-colour JMMB and Wisynco logos from jmmb.com and
 *     wisynco.com (30 Nov 2026). Logos show in their real colours (no grey filter). Sagicor, IEHP and Legacy.com
 *     logos are the versions published on the live About page (qualityworkscg.com/about-us/, 30 Nov 2026); their own
 *     sites block downloads. The Sagicor and Legacy.com files there are grey: full-colour files still to be supplied.
 *   - `industry`: from the case-study record where one exists; otherwise the client's widely known sector.
 *     'Industry to confirm' where we could not confirm it.
 */
export interface ClientMark {
  name: string;
  industry: string;
  logo?: string;
  /** Width / height of the logo artwork after trimming (7 Dec 2026). ClientLogos sizes each logo by area from it. */
  ratio?: number;
  /** Relative bubble size 1 (small) to 3 (large). */
  size: 1 | 2 | 3;
}

export const clients: ClientMark[] = [
  { name: 'Comcast', industry: 'Media & entertainment', logo: '/clients/logo-comcast.png', ratio: 2.56, size: 3 },
  { name: 'AT&T', industry: 'Telecommunications', logo: '/clients/att-logo.png', ratio: 2.24, size: 3 },
  { name: 'FOX', industry: 'Media & entertainment', logo: '/clients/fox-logo.png', ratio: 2.15, size: 2 },
  { name: 'Fandango', industry: 'Media & entertainment', logo: '/clients/Fandango-Logo.png', ratio: 4.71, size: 2 },
  { name: 'Ericsson', industry: 'Telecommunications technology', logo: '/clients/ericsson-logo.png', ratio: 3.86, size: 2 },
  { name: 'Children’s Miracle Network Hospitals', industry: 'Nonprofit & healthcare', logo: '/clients/Childrens-Miracle-Network-Logo.png', ratio: 2.13, size: 2 },
  { name: 'DPD', industry: 'Logistics', logo: '/clients/DPD_logo.png', ratio: 2.20, size: 2 },
  { name: 'Equinox', industry: 'Industry to confirm', logo: '/clients/Equinox_logo.png', ratio: 5.69, size: 1 },
  { name: 'Dunmor', industry: 'Industry to confirm', logo: '/clients/dunmor2.png', ratio: 4.00, size: 1 },
  { name: 'A-MAN, Inc.', industry: 'Education', logo: '/clients/logo-aman.png', ratio: 0.64, size: 1 },
  { name: 'WSSC Water', industry: 'Public sector & utilities', logo: '/clients/wssc-water.svg', ratio: 1.88, size: 2 },
  { name: 'Truist (BB&T / SunTrust)', industry: 'Finance & banking', logo: '/clients/truist.svg', ratio: 4.03, size: 2 },
  { name: 'Sagicor', industry: 'Insurance', logo: '/clients/sagicor.png', ratio: 1.24, size: 1 },
  { name: 'JMMB Group', industry: 'Finance & banking', logo: '/clients/jmmb-colour.png', ratio: 1.94, size: 1 },
  { name: 'Wisynco', industry: 'Retail & distribution', logo: '/clients/wisynco-colour.png', ratio: 2.36, size: 1 },
  { name: 'IEHP', industry: 'Healthcare', logo: '/clients/iehp.png', ratio: 1.82, size: 1 },
  { name: 'Swagbucks', industry: 'Technology', logo: '/clients/swagbucks.svg', ratio: 5.18, size: 1 },
  { name: 'Legacy.com', industry: 'Media & entertainment', logo: '/clients/legacy-com.png', ratio: 4.71, size: 1 },
];

/**
 * Order for the 2 Dec 2026 "Who we help" options (Stacy Kirk: "it starts with the biggest name clients ... put
 * those in front"). Most widely recognised brands first, then the rest. Same 18 distinct clients as above; none
 * added or repeated. Replace with the full list from Norda/accounting once Debra-Kaye has it.
 */
const recognitionOrder = ['Comcast', 'AT&T', 'FOX', 'Truist (BB&T / SunTrust)', 'Fandango', 'Ericsson', 'Children’s Miracle Network Hospitals', 'Equinox', 'DPD', 'WSSC Water', 'IEHP', 'Swagbucks', 'Legacy.com', 'Sagicor', 'JMMB Group', 'Wisynco', 'Dunmor', 'A-MAN, Inc.'];
export const clientsByRecognition: ClientMark[] = recognitionOrder.map((n) => clients.find((c) => c.name === n)!).filter(Boolean);
if (clientsByRecognition.length !== clients.length) throw new Error('clientsByRecognition must list every client exactly once');

/**
 * Client logos per industry page (7 Dec 2026, Janique on the Insurance page: "Do we want to drop logos on this page
 * to build credibility?"). Names refer to records above, so only logos already published on qualityworkscg.com are
 * shown, and only where the client's sector is known (from its published case study or the live client strip).
 * Equinox and Dunmor are left out until their industry is confirmed. Small business has no confirmed client yet.
 */
const INDUSTRY_CLIENTS: Record<string, string[]> = {
  'finance-banking': ['Truist (BB&T / SunTrust)', 'JMMB Group'],
  healthcare: ['IEHP', 'Children’s Miracle Network Hospitals'],
  'social-impact': ['Children’s Miracle Network Hospitals'],
  'public-sector': ['WSSC Water'],
  insurance: ['Sagicor'],
  logistics: ['DPD'],
  'media-entertainment': ['Comcast', 'FOX', 'Fandango', 'Legacy.com'],
  retail: ['Wisynco'],
  technology: ['Ericsson', 'AT&T', 'Swagbucks'],
};
export const clientsForIndustry = (slug: string): ClientMark[] =>
  (INDUSTRY_CLIENTS[slug] ?? []).map((n) => clients.find((c) => c.name === n)).filter((c): c is ClientMark => !!c?.logo);
