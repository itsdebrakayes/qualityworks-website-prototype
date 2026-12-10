/**
 * PEOPLE IMAGERY: the photographs used in page headers (visual revision, docs/15-visual-revision.md).
 *
 * WHAT: one record per header photo: where the file lives, its sizes, the alt text, the crop focus
 *   and, most importantly, where it came from and what we may say about it.
 *
 * WHY: Janique's feedback asked for a more human, people-centred presentation. Every photo here is
 *   already published by QualityWorks on qualityworkscg.com (mostly page-title backgrounds and
 *   industry feature images). Nothing is AI-generated and nothing was sourced from a new stock
 *   library for this prototype.
 *
 * HONESTY RULES (CONTRIBUTING.md rule 1):
 *   - These are licensed-stock style photographs used on the live site. The people in them are NOT
 *     identified as QualityWorks employees or clients. Alt text describes what is visible
 *     ("two colleagues review code"), never "our team" or a named person.
 *   - `licence: 'live-site-asset-unconfirmed'` means: QualityWorks uses the image today, but the
 *     licence terms (e.g. Adobe Stock seat, web-only use) have not been checked for the new site.
 *     Confirm before launch (docs/09 Q-29). Authentic QualityWorks team photography is the
 *     preferred replacement (docs/15 §6, "Required assets").
 *
 * FILES: public/people/{id}-{width}.webp, generated from the live-site originals at 800 / 1600
 *   (and 2400 for the homepage) pixels wide. Re-create them from the source URL if replaced.
 *
 * CONSUMERS: components/PageHero.astro (`image` prop), pages/index.astro (homepage hero),
 *   pages/contact-us/index.astro, pages/industries/[slug].astro (via Industry.heroImage).
 *
 * HOW TO ADD A PHOTO: add the webp files, add a record below, then pass `peopleImage('id')` to
 *   PageHero's `image` prop. `focus` is a CSS object-position: move it towards the faces so they
 *   survive the crop at every width.
 */
export interface PeopleImage {
  /** File stem in public/people/ (files are `${id}-${width}.webp`). */
  id: string;
  /** Widths available on disk, smallest first. */
  widths: number[];
  /** Intrinsic aspect ratio of the source (width / height), for layout stability. */
  ratio: number;
  /** Alt text: what is visible, neutral, never identifies people as staff or clients. */
  alt: string;
  /** CSS object-position used when the photo is cropped. Keep faces inside the crop. */
  focus: string;
  /** The live-site URL the original was taken from. */
  sourceUrl: string;
  /** Licence/approval status for reuse on the new site. */
  licence: 'live-site-asset-unconfirmed' | 'unsplash-licence' | 'pexels-licence' | 'ai-generated-supplied';
}

const LIVE = 'https://qualityworkscg.com/wp-content/uploads/';

export const peopleImagery: PeopleImage[] = [
  { id: 'home-mentoring', widths: [800, 1600, 2400], ratio: 16 / 9, focus: '45% 19%',
    alt: 'A software engineer points to code on a monitor while a colleague at the desk works through it with her',
    sourceUrl: `${LIVE}AdobeStock_507970416-scaled.jpg`, licence: 'live-site-asset-unconfirmed' },
  { id: 'about-team', widths: [800, 1600], ratio: 1600 / 875, focus: '55% 20%',
    alt: 'Colleagues talk through a problem together in a bright open-plan office',
    sourceUrl: `${LIVE}Featue_Image_About_Us.jpg`, licence: 'live-site-asset-unconfirmed' },
  { id: 'careers-colleagues', widths: [800, 1600], ratio: 1800 / 1200, focus: '71% 16%',
    alt: 'A senior executive in a navy suit stands in a bright modern office',
    sourceUrl: `${LIVE}background-page-title-careers.jpg`, licence: 'ai-generated-supplied' },
  { id: 'contact-team', widths: [800, 1600], ratio: 1600 / 1067, focus: '47% 9%',
    alt: 'A group of colleagues review work together on laptops and a tablet',
    sourceUrl: `${LIVE}background-page-title-contact-us.jpg`, licence: 'live-site-asset-unconfirmed' },
  { id: 'services-pair', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 22%',
    alt: 'Senior colleagues work through printed plans at a long wooden table',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: services-pair.jpg)', licence: 'ai-generated-supplied' },
  { id: 'finance-client-meeting', widths: [800, 1600], ratio: 1800 / 1200, focus: '69% 13%',
    alt: 'A senior executive in a navy suit stands in a bright atrium office',
    sourceUrl: `${LIVE}Feature_Image_Banking_Page-web.jpg`, licence: 'ai-generated-supplied' },
  { id: 'insurance-advisor', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 20%',
    alt: 'A mature Black man in his 50s, bald coaching a younger-looking team member at a desk (coach is the focus)',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: insurance-advisor.jpg)', licence: 'ai-generated-supplied' },
  { id: 'healthcare-pharmacy', widths: [800, 1600], ratio: 1800 / 1200, focus: '63% 14%',
    alt: 'A senior businesswoman in a cream blazer sits at a desk in a bright office',
    sourceUrl: `${LIVE}Possible_healthcare_image-feature.jpg`, licence: 'ai-generated-supplied' },
  { id: 'retail-ecommerce', widths: [800, 1600], ratio: 1800 / 1200, focus: '76% 20%',
    alt: 'A senior businesswoman in a cream blazer sits at her desk',
    sourceUrl: `${LIVE}retail-industry.jpg`, licence: 'ai-generated-supplied' },
  { id: 'social-impact-volunteers', widths: [800, 1600], ratio: 1800 / 1200, focus: '52% 0%',
    alt: 'A senior executive leads a round-table workshop with sticky notes',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: social-impact-volunteers.jpg)', licence: 'ai-generated-supplied' },
  { id: 'technology-pair', widths: [600], ratio: 1, focus: '50% 20%',
    alt: 'Two colleagues talk beside a desk with code on two monitors',
    sourceUrl: `${LIVE}technology-industry.jpg`, licence: 'live-site-asset-unconfirmed' },
  { id: 'logistics-warehouse', widths: [800, 1600], ratio: 1800 / 1200, focus: '77% 18%',
    alt: 'A senior businesswoman sits in a bright office overlooking the city',
    sourceUrl: `${LIVE}logistics-inustry.jpg`, licence: 'ai-generated-supplied' },
  // Section overview headers (added after review: every page reachable as a menu "overview" gets a photo).
  { id: 'products-engineer', widths: [800, 1600], ratio: 1600 / 1067, focus: '69% 33%',
    alt: 'An engineer smiles while working at a desk with code on two monitors',
    sourceUrl: `${LIVE}AdobeStock_434993367.jpeg`, licence: 'live-site-asset-unconfirmed' },
  { id: 'industries-team', widths: [800, 1136], ratio: 1136 / 900, focus: '53% 16%',
    alt: 'A team talks through ideas around a meeting table with laptops',
    sourceUrl: `${LIVE}teama.jpg`, licence: 'live-site-asset-unconfirmed' },
  { id: 'results-celebration', widths: [800, 1600], ratio: 1600 / 1067, focus: '60% 20%',
    alt: 'A developer raises a fist in celebration in front of a monitor showing code',
    sourceUrl: `${LIVE}AdobeStock_215707658-web-scaled.jpg`, licence: 'live-site-asset-unconfirmed' },
  // 600px source only (no larger original on the live site): soft on large screens; replacement listed in docs/15 §6.
  { id: 'resources-audience', widths: [800, 1600], ratio: 1800 / 1200, focus: '62% 20%',
    alt: 'Three senior colleagues review data on a wall screen',
    sourceUrl: `${LIVE}About_Us_Our_Team_image_sm.jpg`, licence: 'ai-generated-supplied' },
  // Executive review, 24-25 Nov 2026 (Stacy Kirk, relayed by the project lead): every person on the site should
  // look like our BUYERS: mature, corporate, well-dressed decision-makers. Senior white male executives first,
  // then Black businesswomen in their 40s+ and mature Black businessmen. No young developers or students.
  // Stock photographs (Unsplash License / Pexels License: free commercial use, no attribution required).
  // Stock models, NOT QualityWorks staff or clients. Placeholders until commissioned photography exists (docs/17 §6).
  // Homepage hero + Why QualityWorks (26 Nov 2026): AI-generated portraits supplied by the project lead, matching
  // the agreed buyer criteria. Generated images, not real people; not QualityWorks staff or clients.
  // Homepage hero (4 Dec 2026): the hero photo published on the live qualityworkscg.com homepage
  // (wp-content/uploads/background-home-hero.jpg, retrieved 4 Dec 2026). A casually dressed man and a Black woman at a
  // screen, matching Stacy Kirk's 2 Dec description ("the man we have ... and then maybe like a black woman").
  { id: 'hero-live', widths: [800, 1600, 1920], ratio: 1920 / 1090, focus: '72% 30%',
    alt: 'Two colleagues smile as they look at code on a monitor together',
    sourceUrl: 'https://qualityworkscg.com/wp-content/uploads/background-home-hero.jpg', licence: 'live-site-asset-unconfirmed' },
  // Homepage hero (Stacy Kirk, 2 Dec 2026 walkthrough: approachable and diverse, casually dressed, not suit-heavy).
  // Stock photo by Mizuno K on Pexels (Pexels licence). Models are stock models, never presented as staff or clients.
  { id: 'hero-pair', widths: [800, 1600], ratio: 4000 / 4600, focus: '50% 30%',
    alt: 'Two colleagues, a man in a light-blue shirt and a woman in a cream blazer, review work together on a laptop',
    sourceUrl: 'https://www.pexels.com/photo/man-and-woman-using-laptop-in-an-office-12903148/', licence: 'pexels-licence' },
  { id: 'exec-leader', widths: [800, 1600], ratio: 1672 / 941, focus: '74% 22%',
    alt: 'A senior executive in a navy suit sits at his laptop in a high-rise office',
    sourceUrl: 'supplied by the project lead (AI-generated)', licence: 'ai-generated-supplied' },
  { id: 'why-exec', widths: [800, 1600], ratio: 1536 / 1024, focus: '28% 19%',
    alt: 'A senior businesswoman in a cream blazer holds a laptop in a bright modern office',
    sourceUrl: 'supplied by the project lead (AI-generated)', licence: 'ai-generated-supplied' },
  { id: 'card-test-automation', widths: [800, 1600], ratio: 1800 / 1200, focus: '42% 26%',
    alt: 'A Black woman in her late 40s with short natural hair reviewing test results on a laptop with a colleague beside them',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-test-automation.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-ai-governance', widths: [800, 1600], ratio: 1800 / 1200, focus: '30% 1%',
    alt: 'A white man in his 50s, clean-shaven, greying temples laughing with two colleagues in a lounge area',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-ai-governance.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-ai-service', widths: [800, 1600], ratio: 1800 / 1200, focus: '64% 12%',
    alt: 'A senior white man in his 60s with rimless glasses chairing a round-table workshop with sticky notes',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-ai-service.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-ai-test-squad', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 20%',
    alt: 'A Black man in his 60s with white hair and glasses checking a mobile app on a phone while a colleague holds a tablet',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-ai-test-squad.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-api-cloud-services-testing', widths: [800, 1600], ratio: 1800 / 1200, focus: '36% 22%',
    alt: 'A white man in his 50s, clean-shaven, greying temples presenting a roadmap slide to a small seated group',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-api-cloud-services-testing.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-consulting-training', widths: [800, 1600], ratio: 1800 / 1200, focus: '52% 16%',
    alt: 'A businesswoman and a senior colleague work through a laptop in a warm wood office',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-consulting-training.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-custom-software-development', widths: [800, 1600], ratio: 1800 / 1200, focus: '53% 25%',
    alt: 'A senior executive in a charcoal suit signs off a project plan at his desk',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-custom-software-development.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-data-quality', widths: [800, 1600], ratio: 1800 / 1200, focus: '67% 9%',
    alt: 'A Black woman in her 50s with braids pinned up running a training session in front of a small class',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-data-quality.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-dedicated-teams', widths: [800, 1600], ratio: 1800 / 1200, focus: '48% 22%',
    alt: 'A white man in his early 60s with thick grey hair discussing a chart on a printed report across a table',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-dedicated-teams.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-digital-agile-transformation', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 20%',
    alt: 'A mature Black man in his 50s, bald sketching a product idea on paper with a designer',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-digital-agile-transformation.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-finance-banking', widths: [800, 1600], ratio: 1800 / 1200, focus: '26% 26%',
    alt: 'A senior executive presents beside a wall screen in a brick loft office',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-finance-banking.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-full-stack-testing', widths: [800, 1600], ratio: 1800 / 1200, focus: '31% 11%',
    alt: 'A mature Black man in his 50s with a close-trimmed grey beard leading a stand-up meeting with four colleagues standing around a table',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-full-stack-testing.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-healthcare', widths: [800, 1600], ratio: 1800 / 1200, focus: '38% 10%',
    alt: 'A Black woman in her mid-40s with a sleek shoulder-length bob taking notes during a conference talk',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-healthcare.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-innovation-tourism', widths: [800, 1600], ratio: 1800 / 1200, focus: '45% 8%',
    alt: 'A mature Black man in his 50s with a close-trimmed grey beard coffee cup in hand',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-innovation-tourism.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-insurance', widths: [800, 1600], ratio: 1800 / 1200, focus: '52% 15%',
    alt: 'A senior white man in his 50s with a short beard greeting a visiting team in a lobby',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-insurance.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-logistics', widths: [800, 1600], ratio: 1800 / 1200, focus: '60% 13%',
    alt: 'A Black woman in her 50s with a natural grey afro talking on the phone while looking at a tablet',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-logistics.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-media-entertainment', widths: [800, 1600], ratio: 1800 / 1200, focus: '67% 23%',
    alt: 'A mature Black man in his 50s, bald examining printed prototypes laid out on a table',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-media-entertainment.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-non-functional-testing', widths: [800, 1600], ratio: 1800 / 1200, focus: '42% 11%',
    alt: 'A Black woman in her 50s with braids pinned up notebook open',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-non-functional-testing.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-public-sector', widths: [800, 1600], ratio: 1800 / 1200, focus: '53% 17%',
    alt: 'A mature Black man in his 50s with a close-trimmed grey beard reviewing test results on a laptop with a colleague beside them',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-public-sector.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-retail', widths: [800, 1600], ratio: 1800 / 1200, focus: '70% 14%',
    alt: 'A senior executive walks through a loft office with colleagues',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-retail.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-small-business', widths: [800, 1600], ratio: 1800 / 1200, focus: '52% 12%',
    alt: 'A senior white man in his 60s with rimless glasses leading a stand-up meeting with four colleagues standing around a table',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-small-business.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-social-impact', widths: [800, 1600], ratio: 1800 / 1200, focus: '33% 26%',
    alt: 'A Black woman in her late 40s with short natural hair working on a laptop at a café-style office table',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-social-impact.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-staff-augmentation', widths: [800, 1600], ratio: 1800 / 1200, focus: '42% 14%',
    alt: 'A senior white man in his late 50s with silver hair shaking hands with a new client at a reception desk',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-staff-augmentation.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-technology-advisory-partnership', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 28%',
    alt: 'A Black woman in her 50s with a natural grey afro smiling',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-technology-advisory-partnership.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-technology', widths: [800, 1600], ratio: 1800 / 1200, focus: '54% 15%',
    alt: 'A senior white man in his late 50s with silver hair listening',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-technology.jpg)', licence: 'ai-generated-supplied' },
  { id: 'card-web-mobile-application-testing', widths: [800, 1600], ratio: 1800 / 1200, focus: '38% 10%',
    alt: 'A senior executive explains a workflow sketched on a glass wall',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: card-web-mobile-application-testing.jpg)', licence: 'ai-generated-supplied' },
  { id: 't-5', widths: [800, 1200], ratio: 1600 / 2000, focus: '54% 14%',
    alt: 'Placeholder portrait: a businesswoman in a green blazer',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: testimonial-portrait-05.jpg)', licence: 'ai-generated-supplied' },
  { id: 't-6', widths: [800, 1200], ratio: 1600 / 2000, focus: '62% 14%',
    alt: 'Placeholder portrait: a white man in his 50s, clean-shaven, greying temples',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: testimonial-portrait-06.jpg)', licence: 'ai-generated-supplied' },
  { id: 't-7', widths: [800, 1200], ratio: 1600 / 2000, focus: '50% 14%',
    alt: 'Placeholder portrait: a Black man in his 60s with white hair and glasses',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: testimonial-portrait-07.jpg)', licence: 'ai-generated-supplied' },
  { id: 't-8', widths: [800, 1200], ratio: 1600 / 2000, focus: '53% 14%',
    alt: 'Placeholder portrait: a Black woman in her mid-40s with a sleek shoulder-length bob',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: testimonial-portrait-08.jpg)', licence: 'ai-generated-supplied' },
  { id: 'ai-boardroom-leader', widths: [800, 1600], ratio: 1536 / 1024, focus: '75% 21%',
    alt: 'A senior businesswoman in a dark blazer sits at a boardroom table in front of a city skyline',
    sourceUrl: 'supplied by the project lead (AI-generated, 30 Nov 2026)', licence: 'ai-generated-supplied' },
  { id: 'why-leader', widths: [800, 1600], ratio: 1600 / 2343, focus: '55% 27%',
    alt: 'A senior businesswoman in a white blouse holds a stack of binders in a modern office',
    sourceUrl: 'https://www.pexels.com/photo/5668875/', licence: 'pexels-licence' },
  { id: 'svc-testing', widths: [800, 1600], ratio: 1800 / 1200, focus: '52% 15%',
    alt: 'A businesswoman leads a meeting with two colleagues',
    sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: service-card-03.jpg)', licence: 'ai-generated-supplied' },
  { id: 'svc-build', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 20%',
    alt: 'A businesswoman shakes hands with an executive in a bright office',
    sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: service-card-02.jpg)', licence: 'ai-generated-supplied' },
  { id: 'svc-agents', widths: [800, 1600], ratio: 1800 / 1200, focus: '57% 8%',
    alt: 'Three colleagues discuss a project around a meeting table',
    sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: service-card-01.jpg)', licence: 'ai-generated-supplied' },
  { id: 'exec-review', widths: [800, 1600], ratio: 1800 / 1200, focus: '68% 21%',
    alt: 'A senior executive in a navy suit sits at a boardroom table with a city view',
    sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-30.jpg)', licence: 'ai-generated-supplied' },
  { id: 'exec-office', widths: [800, 1600], ratio: 1800 / 1200, focus: '81% 23%',
    alt: 'A senior white man in his 50s with a short beard discussing a chart on a printed report across a table',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: exec-office.jpg)', licence: 'ai-generated-supplied' },
  // exec-desk focus moved right (37% to 80%) so his face sits clear of the left-to-right fade on Agents as a
  // Service and less of the empty left of the photo shows (Janique, 10 Dec 2026).
  { id: 'exec-desk', widths: [800, 1600], ratio: 1800 / 1200, focus: '80% 17%',
    alt: 'A mature Black man in his 50s with a close-trimmed grey beard laughing with two colleagues in a lounge area',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: exec-desk.jpg)', licence: 'ai-generated-supplied' },
  { id: 'exec-meeting', widths: [800, 1600], ratio: 1800 / 1200, focus: '71% 20%',
    alt: 'A senior businesswoman sits at a desk with her laptop in a bright office',
    sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-27.jpg)', licence: 'ai-generated-supplied' },
  { id: 'exec-boardroom', widths: [800, 1600], ratio: 1800 / 1200, focus: '73% 14%',
    alt: 'A senior businesswoman with grey hair stands with folded arms in a bright office',
    sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-01.jpg)', licence: 'ai-generated-supplied' },
  { id: 'work-team', widths: [800, 1600], ratio: 1800 / 1200, focus: '70% 13%',
    alt: 'A senior executive in a navy suit stands in a bright modern office',
    sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-36.jpg)', licence: 'ai-generated-supplied' },
  { id: 'telecom-ops', widths: [800, 1600], ratio: 3 / 2, focus: '65% 19%',
    alt: 'An engineer walks through a data centre aisle carrying a laptop',
    sourceUrl: 'https://unsplash.com/photos/1573164713988-8665fc963095', licence: 'unsplash-licence' },
  // Unique-photo set (26 Nov 2026, Janique: "let's avoid using the same pic over and over"). Pexels License stock
  // from professional corporate shoots. Each id is used in ONE place on the site (see the usage map in
  // docs/17-executive-review.md §6); id = px-<Pexels photo id>. To be replaced by approved AI-generated or
  // commissioned photography once the supervisor approves (same criteria: mature, corporate buyers).
  { id: 'px-5439409', widths: [800, 1600], ratio: 1800 / 1200, focus: '81% 22%', alt: 'Three senior colleagues discuss a chart on a wall screen', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-44.jpg)', licence: 'ai-generated-supplied' },
  // Full-Stack Testing hero. Focus pinned to the photo's top edge (8 Dec 2026, owner and Janique: "top part of the pic
  // is a bit cut off"), so the wide desktop crop keeps all the headroom the photo has.
  { id: 'px-5439391', widths: [800, 1600], ratio: 1800 / 1200, focus: '72% 0%', alt: 'A senior businesswoman sits at a desk in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-39.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439432', widths: [800, 1600], ratio: 1800 / 1200, focus: '74% 13%', alt: 'A senior executive in a navy suit sits in a high-rise office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-46.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668870', widths: [800, 1600], ratio: 1800 / 1200, focus: '73% 12%', alt: 'A senior businesswoman in a cream suit stands in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-40.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668852', widths: [800, 1600], ratio: 1800 / 1200, focus: '62% 20%', alt: 'Three senior colleagues discuss a chart on a wall screen', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-35.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439394', widths: [800, 1600], ratio: 1800 / 1200, focus: '78% 18%', alt: 'A senior executive in a navy suit sits at a desk in a high-rise office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-34.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668858', widths: [800, 1600], ratio: 1800 / 1200, focus: '76% 15%', alt: 'A senior businesswoman in a cream suit stands in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-24.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668790', widths: [800, 1600], ratio: 1800 / 1200, focus: '62% 20%', alt: 'Three senior colleagues review figures on a wall screen', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-41.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668843', widths: [800, 1600], ratio: 1800 / 1200, focus: '76% 21%', alt: 'A senior executive in a navy suit sits in a bright boardroom', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-42.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668879', widths: [800, 1600], ratio: 1800 / 1200, focus: '71% 21%', alt: 'A senior businesswoman sits at a desk with a coffee cup in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-31.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439406', widths: [800, 1600], ratio: 1800 / 1200, focus: '71% 18%', alt: 'A senior businesswoman with grey hair sits in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-45.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841444', widths: [800, 1600], ratio: 1800 / 1200, focus: '73% 17%', alt: 'A senior businesswoman in a cream blazer sits in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-43.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439397', widths: [800, 1600], ratio: 1800 / 1200, focus: '62% 20%', alt: 'Three senior colleagues review a chart on a wall screen', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-38.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439474', widths: [800, 1600], ratio: 1800 / 1200, focus: '73% 11%', alt: 'A senior executive in a navy suit stands in a bright boardroom', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-10.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439373', widths: [800, 1600], ratio: 1800 / 1200, focus: '64% 10%',
    alt: 'A Black woman in her 50s with a natural grey afro shaking hands with a new client at a reception desk',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-5439373.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-8761513', widths: [800, 1600], ratio: 1800 / 1200, focus: '77% 15%', alt: 'A senior businesswoman in a cream suit sits in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-09.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-8761552', widths: [800, 1600], ratio: 1800 / 1200, focus: '85% 5%',
    alt: 'A Black woman in her late 40s with short natural hair running a training session in front of a small class',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-8761552.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439438', widths: [800, 1600], ratio: 1800 / 1200, focus: '74% 8%', alt: 'A senior businesswoman in a cream blazer sits in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-33.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668796', widths: [800, 1600], ratio: 1800 / 1200, focus: '74% 23%', alt: 'A senior businesswoman in a cream suit sits in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-37.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841452', widths: [800, 1600], ratio: 1800 / 1200, focus: '62% 20%', alt: 'Three senior colleagues review a chart on a wall screen', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-32.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439367', widths: [800, 1600], ratio: 1800 / 1200, focus: '40% 21%', alt: 'Two executives review a presentation on a wall screen', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: before-you-start-03.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439370', widths: [800, 1600], ratio: 1600 / 1067, focus: '46% 31%', alt: 'A professional sits at a meeting table in a bright office', sourceUrl: 'https://www.pexels.com/photo/5439370/', licence: 'pexels-licence' },
  { id: 'px-5439376', widths: [800, 1600], ratio: 1600 / 1067, focus: '50% 20%', alt: 'Two colleagues meet across a long meeting table', sourceUrl: 'https://www.pexels.com/photo/5439376/', licence: 'pexels-licence' },
  { id: 'px-5439382', widths: [800, 1600], ratio: 1600 / 2400, focus: '50% 20%', alt: 'A businessman in a suit sits at the head of a conference table', sourceUrl: 'https://www.pexels.com/photo/5439382/', licence: 'pexels-licence' },
  { id: 'px-5439400', widths: [800, 1600], ratio: 1600 / 1067, focus: '51% 25%', alt: 'A businessman takes notes at a meeting table', sourceUrl: 'https://www.pexels.com/photo/5439400/', licence: 'pexels-licence' },
  { id: 'px-5439444', widths: [800, 1600], ratio: 1800 / 1200, focus: '37% 19%',
    alt: 'A senior white man in his 50s with a short beard checking a mobile app on a phone while a colleague holds a tablet',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-5439444.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439447', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 22%',
    alt: 'A businesswoman and a senior colleague talk as they walk through the office',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-5439447.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439453', widths: [800, 1600], ratio: 1800 / 1200, focus: '37% 19%',
    alt: 'A senior white man in his 60s with rimless glasses coaching a younger-looking team member at a desk (coach is the focus)',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-5439453.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439459', widths: [800, 1600], ratio: 1280 / 1600, focus: '72% 33%', alt: 'A businesswoman leads a discussion with colleagues at a meeting table', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: qualitywatcher-01.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439465', widths: [800, 1600], ratio: 1800 / 1200, focus: '36% 19%',
    alt: 'A Black woman in her 50s with braids pinned up coffee cup in hand',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-5439465.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439468', widths: [800, 1600], ratio: 1800 / 1200, focus: '30% 25%',
    alt: 'A white man in his 50s, clean-shaven, greying temples chairing a round-table workshop with sticky notes',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-5439468.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439471', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 22%',
    alt: 'A Black man in his 60s with white hair and glasses running a training session in front of a small class',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-5439471.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668832', widths: [800, 1600], ratio: 1800 / 1200, focus: '40% 20%', alt: 'Four senior colleagues discuss ideas together in a bright modern office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: before-you-start-02.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668877', widths: [800, 1600], ratio: 1800 / 1200, focus: '35% 14%', alt: 'A senior executive and a colleague review a laptop together in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: before-you-start-01.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841428', widths: [800, 1600], ratio: 1600 / 2400, focus: '48% 30%', alt: 'A senior executive writes notes at his desk', sourceUrl: 'https://www.pexels.com/photo/7841428/', licence: 'pexels-licence' },
  { id: 'px-7841497', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 20%',
    alt: 'A mature Black man in his 50s, bald signing off a project plan at a desk',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-7841497.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841503', widths: [800, 1600], ratio: 1800 / 1200, focus: '67% 13%', alt: 'A senior executive in a navy suit sits at a boardroom table with a city view', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-06.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-8761510', widths: [800, 1600], ratio: 1800 / 1200, focus: '37% 21%',
    alt: 'A white man in his early 60s with thick grey hair smiling',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-8761510.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668828', widths: [800, 1600], ratio: 1600 / 1067, focus: '57% 26%', alt: 'Three colleagues review documents together in an office', sourceUrl: 'https://www.pexels.com/photo/5668828/', licence: 'pexels-licence' },
  { id: 'px-7841482', widths: [800, 1600], ratio: 1800 / 1200, focus: '32% 19%',
    alt: 'A senior white man in his late 50s with silver hair sketching a product idea on paper with a designer',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-7841482.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841464', widths: [800, 1600], ratio: 1800 / 1200, focus: '61% 17%',
    alt: 'A Black woman in her late 40s with short natural hair discussing a chart on a printed report across a table',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-7841464.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841416', widths: [800, 1600], ratio: 1800 / 1200, focus: '74% 22%', alt: 'A senior businesswoman with grey hair sits in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-21.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668768', widths: [800, 1600], ratio: 1800 / 1200, focus: '72% 15%', alt: 'A senior businesswoman in a cream blazer sits at her desk', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-07.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668778', widths: [800, 1600], ratio: 1800 / 1200, focus: '75% 17%', alt: 'A senior businesswoman with grey curls sits in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-25.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-8761560', widths: [800, 1600], ratio: 1800 / 1200, focus: '75% 25%', alt: 'A senior executive in a navy suit sits at a desk with a city view', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-18.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668764', widths: [800, 1600], ratio: 1800 / 1200, focus: '70% 15%', alt: 'A senior executive in a navy suit stands in a bright atrium office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-28.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439480', widths: [800, 1600], ratio: 1800 / 1200, focus: '62% 20%', alt: 'Three senior colleagues review a chart on a wall screen in a high-rise office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-02.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5668766', widths: [800, 1600], ratio: 1600 / 2168, focus: '56% 23%', alt: 'A businesswoman in a dark suit stands with her arms folded', sourceUrl: 'https://www.pexels.com/photo/5668766/', licence: 'pexels-licence' },
  { id: 'px-5439456', widths: [800, 1600], ratio: 1800 / 1200, focus: '73% 13%', alt: 'A senior executive in a navy suit sits in a high-rise office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-22.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439477', widths: [800, 1600], ratio: 1800 / 1200, focus: '73% 14%', alt: 'A senior businesswoman in a cream suit leans on a rail in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-16.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841488', widths: [800, 1600], ratio: 1800 / 1200, focus: '62% 23%', alt: 'A businesswoman leads a discussion with two colleagues at a meeting table', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: closing-lets-talk-01.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841500', widths: [800, 1600], ratio: 1800 / 1200, focus: '72% 12%', alt: 'Two executives discuss a chart on a wall screen', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: closing-lets-talk-10.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841509', widths: [800, 1600], ratio: 1800 / 1200, focus: '87% 14%', alt: 'A businesswoman presents to colleagues seated at a meeting table', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: closing-lets-talk-05.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-8761528', widths: [800, 1600], ratio: 1800 / 1200, focus: '78% 14%',
    alt: 'A white man in his early 60s with thick grey hair coffee cup in hand',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-8761528.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-8761516', widths: [800, 1600], ratio: 1800 / 1200, focus: '42% 13%', alt: 'A senior businesswoman sits at a desk in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: page-header-03.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841476', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 20%',
    alt: 'Two executives shake hands in a modern office',
    sourceUrl: 'supplied by the project lead (AI-generated set 2, 1 Dec 2026: px-7841476.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841491', widths: [800, 1600], ratio: 1800 / 1200, focus: '82% 23%', alt: 'An executive and a colleague work through something on a laptop', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: closing-lets-talk-08.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841485', widths: [800, 1600], ratio: 1800 / 1200, focus: '67% 24%', alt: 'An executive and a colleague smile while reviewing a laptop together', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: closing-lets-talk-02.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841432', widths: [800, 1600], ratio: 1800 / 1200, focus: '62% 20%', alt: 'A businesswoman shakes hands with an executive in a bright office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: closing-lets-talk-06.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841456', widths: [800, 1600], ratio: 1800 / 1200, focus: '50% 18%', alt: 'A businesswoman talks with two colleagues across a meeting table', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: closing-lets-talk-07.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841460', widths: [800, 1600], ratio: 1800 / 1200, focus: '77% 21%', alt: 'Senior colleagues review figures together at a whiteboard', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: closing-lets-talk-09.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-7841468', widths: [800, 1600], ratio: 1800 / 1200, focus: '62% 20%', alt: 'Two executives talk beside the window of a high-rise office', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: closing-lets-talk-04.jpg)', licence: 'ai-generated-supplied' },
  { id: 'px-5439403', widths: [800, 1600], ratio: 1800 / 1200, focus: '76% 24%', alt: 'A group of senior colleagues gathers around a whiteboard', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: closing-lets-talk-03.jpg)', licence: 'ai-generated-supplied' },
  // Testimonial PLACEHOLDER portraits (stock models). Never pair them with a real client's name or quote.
  { id: 't-1', widths: [800, 1200], ratio: 1280 / 1600, focus: '53% 12%', alt: 'Placeholder portrait: a senior businesswoman in a cream blazer', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: testimonial-portrait-01.jpg)', licence: 'ai-generated-supplied' },
  { id: 't-2', widths: [800, 1200], ratio: 1280 / 1600, focus: '52% 14%', alt: 'Placeholder portrait: a senior executive in a navy suit', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: testimonial-portrait-02.jpg)', licence: 'ai-generated-supplied' },
  { id: 't-3', widths: [800, 1200], ratio: 1280 / 1600, focus: '51% 12%', alt: 'Placeholder portrait: a businesswoman in a cream blazer', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: testimonial-portrait-03.jpg)', licence: 'ai-generated-supplied' },
  { id: 't-4', widths: [800, 1200], ratio: 1280 / 1600, focus: '53% 14%', alt: 'Placeholder portrait: a senior executive in a navy suit', sourceUrl: 'supplied by the project lead (AI-generated set, 30 Nov 2026: testimonial-portrait-04.jpg)', licence: 'ai-generated-supplied' },
];

/** Look up a header photo by id. Throws at build time for an unknown id, so a typo cannot reach a built page. */
export const peopleImage = (id: string): PeopleImage => {
  const img = peopleImagery.find((p) => p.id === id);
  if (!img) throw new Error(`Unknown people image "${id}" (src/data/peopleImagery.ts)`);
  return img;
};

/** srcset string for a record: "/people/id-800.webp 800w, /people/id-1600.webp 1600w". */
export const peopleSrcset = (img: PeopleImage) => img.widths.map((w) => `/people/${img.id}-${w}.webp ${w}w`).join(', ');
/** Default src (largest file up to 1600px). */
export const peopleSrc = (img: PeopleImage) => `/people/${img.id}-${Math.max(...img.widths.filter((w) => w <= 1600))}.webp`;
