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
  /** Relative bubble size 1 (small) to 3 (large). */
  size: 1 | 2 | 3;
}

export const clients: ClientMark[] = [
  { name: 'Comcast', industry: 'Media & entertainment', logo: '/clients/logo-comcast.png', size: 3 },
  { name: 'AT&T', industry: 'Telecommunications', logo: '/clients/att-logo.png', size: 3 },
  { name: 'FOX', industry: 'Media & entertainment', logo: '/clients/fox-logo.png', size: 2 },
  { name: 'Fandango', industry: 'Media & entertainment', logo: '/clients/Fandango-Logo.png', size: 2 },
  { name: 'Ericsson', industry: 'Telecommunications technology', logo: '/clients/ericsson-logo.png', size: 2 },
  { name: 'Children’s Miracle Network Hospitals', industry: 'Nonprofit & healthcare', logo: '/clients/Childrens-Miracle-Network-Logo.png', size: 2 },
  { name: 'DPD', industry: 'Logistics', logo: '/clients/DPD_logo.png', size: 2 },
  { name: 'Equinox', industry: 'Industry to confirm', logo: '/clients/Equinox_logo.png', size: 1 },
  { name: 'Dunmor', industry: 'Industry to confirm', logo: '/clients/dunmor2.png', size: 1 },
  { name: 'A-MAN, Inc.', industry: 'Education', logo: '/clients/logo-aman.png', size: 1 },
  { name: 'WSSC Water', industry: 'Public sector & utilities', logo: '/clients/wssc-water.svg', size: 2 },
  { name: 'Truist (BB&T / SunTrust)', industry: 'Finance & banking', logo: '/clients/truist.svg', size: 2 },
  { name: 'Sagicor', industry: 'Insurance', logo: '/clients/sagicor.png', size: 1 },
  { name: 'JMMB Group', industry: 'Finance & banking', logo: '/clients/jmmb-colour.png', size: 1 },
  { name: 'Wisynco', industry: 'Retail & distribution', logo: '/clients/wisynco-colour.png', size: 1 },
  { name: 'IEHP', industry: 'Healthcare', logo: '/clients/iehp.png', size: 1 },
  { name: 'Swagbucks', industry: 'Technology', logo: '/clients/swagbucks.svg', size: 1 },
  { name: 'Legacy.com', industry: 'Media & entertainment', logo: '/clients/legacy-com.png', size: 1 },
];

/**
 * Order for the 2 Dec 2026 "Who we help" options (Stacy Kirk: "it starts with the biggest name clients ... put
 * those in front"). Most widely recognised brands first, then the rest. Same 18 distinct clients as above; none
 * added or repeated. Replace with the full list from Norda/accounting once Debra-Kaye has it.
 */
const recognitionOrder = ['Comcast', 'AT&T', 'FOX', 'Truist (BB&T / SunTrust)', 'Fandango', 'Ericsson', 'Children’s Miracle Network Hospitals', 'Equinox', 'DPD', 'WSSC Water', 'IEHP', 'Swagbucks', 'Legacy.com', 'Sagicor', 'JMMB Group', 'Wisynco', 'Dunmor', 'A-MAN, Inc.'];
export const clientsByRecognition: ClientMark[] = recognitionOrder.map((n) => clients.find((c) => c.name === n)!).filter(Boolean);
if (clientsByRecognition.length !== clients.length) throw new Error('clientsByRecognition must list every client exactly once');
