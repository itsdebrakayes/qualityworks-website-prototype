/**
 * INDUSTRIES AND AUDIENCES: one Industry record per /industries/{slug}/ page.
 *
 * WHAT: sector pages from the live site (Finance & Banking, Healthcare, Social Impact in full; five
 *   more as summary records) plus two PROPOSED audience pages (Public Sector & Utilities, Small &
 *   Mid-Size Businesses) that do not exist on the live site.
 *
 * EXPORTS AND CONSUMERS
 *   industries     all records. Used by /industries/ (split into live sectors and proposed
 *                  audiences), /industries/[slug]/ (one page per record) and the homepage.
 *   industryBySlug lookup used by CaseStudyCard, ServiceTemplate and the case-study list/detail pages
 *                  (to label a case study's `industry` slug).
 *
 * HOW TO EXTEND
 *   - New sector: copy a full record, set `status: 'live'` only if the page exists on the live site,
 *     use live(slug) provenance for copied copy or proposed(note) for new copy, and add the link to
 *     navigation.ts ("Who We Help").
 *   - Upgrading a summary record: move it out of the tuple list into a full object with real
 *     considerations and `contentDepth: 'full'`.
 *   - `capabilities`, `products` and `caseStudies` hold slugs from services.ts, products.ts and
 *     caseStudies.ts (public slugs). Unknown slugs are silently skipped by the page, so check them.
 *
 * GOTCHAS
 *   - Proposed pages need QM-41 sitemap approval; the page shows a "proposed page" label in review
 *     builds and carries a data-release-blocker in release builds. Summary records also carry a
 *     release blocker until their copy is migrated.
 *   - `slug` values are also used as CaseStudy.industry values and as filter values on /case-studies/.
 */
import type { Industry, Provenance } from './types';

// Provenance for copy taken from the live industry page /industries/{slug}/ (retrieved 2026-11-17);
// 'published-live' = on the site today, re-approval needed before reuse.
const live = (slug: string, note?: string): Provenance => ({ source: 'live-site-copy', approval: 'published-live', sourceUrl: `https://qualityworkscg.com/industries/${slug}/`, retrievedAt: '2026-11-17', note });
// Provenance for new copy written for the prototype: awaiting content-owner approval.
const proposed = (note: string): Provenance => ({ source: 'proposed-copy', approval: 'pending-approval', note });
// Default primary CTA shared by the sector pages.
const contact = { label: 'Talk to an industry expert', href: '/contact-us/', kind: 'primary' as const };

/** Every industry/audience page record, in display order. */
export const industries: Industry[] = [
  // ── Live sectors with full structured copy (from the live industry pages)
  {
    slug: 'finance-banking', path: '/industries/finance-banking/', name: 'Finance & Banking', status: 'live',
    heroTitle: 'Making quality work for banking and fintech',
    heroLede: 'Innovative banking solutions for the digital world: accurate calculations, secure transactions and experiences customers trust.',
    buyerChallenge: 'Financial institutions must modernize core banking, investment and remittance platforms while every release is checked for calculation accuracy, security and regulatory adherence. Legacy-to-modern integrations multiply the testing workload, and leadership often lacks visibility into test progress.',
    considerations: [
      { title: 'Accuracy and compliance by default', text: 'We work to ensure accurate financial calculations, secure transactions and adherence to regulatory standards, to prevent errors, fraud and financial losses.' },
      { title: 'Modernization without regression', text: 'Legacy platforms often have no documentation or test cases. We build the regression safety net first, then automate it.' },
      { title: 'Capability that stays in-house', text: 'At JMMB, the bank’s existing QA staff were trained in test case management and automation alongside our engineers.' },
    ],
    capabilities: ['test-automation', 'full-stack-testing', 'api-cloud-services-testing', 'digital-agile-transformation'],
    caseStudies: ['jmmb-group-leverages-automation-best-practices', 'fintech-legacy-platform-modernization', 'financial-best-practices'],
    primaryCta: contact, personas: { primary: 'Enterprise CTO / VP Engineering', secondary: 'QA Director' },
    seo: { title: 'QA & Software Testing for Banking and Fintech | QualityWorks', description: 'Test automation, modernization QA and agile delivery for banks and fintech, with published results from JMMB and other financial institutions.' },
    contentDepth: 'full', provenance: live('finance-banking'),
  },
  {
    slug: 'healthcare', path: '/industries/healthcare/', name: 'Healthcare', status: 'live',
    heroTitle: 'Making quality work for healthcare',
    heroLede: 'Delivering quality care while working in compliant systems and processes.',
    buyerChallenge: 'Healthcare organizations must serve professionals and patients through systems that protect patient information and meet HIPAA obligations, while the pace of technology change keeps rising.',
    considerations: [
      { title: 'Compliance-aware teams', text: 'QualityWorks states that its teams receive HIPAA compliance training along with monthly cybersecurity training (claim C19 — confirm before publishing).' },
      { title: 'A roadmap for delivery', text: 'For Inland Empire Health Plan, two weeks on site produced a three-phase DevOps transformation roadmap.' },
      { title: 'Patient-facing reliability', text: 'Functional, accessibility and performance testing for patient and provider experiences.' },
    ],
    capabilities: ['digital-agile-transformation', 'test-automation', 'non-functional-testing', 'data-quality'],
    caseStudies: ['building-a-roadmap-to-continuous-improvement'],
    primaryCta: contact, personas: { primary: 'Healthcare IT leader', secondary: 'QA Director' },
    seo: { title: 'Software Quality for Healthcare Organizations | QualityWorks', description: 'Compliance-aware QA, DevOps transformation support and accessible, reliable patient and provider experiences for healthcare organizations.' },
    contentDepth: 'full', provenance: live('healthcare'),
  },
  {
    slug: 'social-impact', path: '/industries/social-impact/', name: 'Social Impact', status: 'live',
    heroTitle: 'Making quality work for social impact',
    heroLede: 'Supporting your mission by focusing on quality — with solutions centered on empathy, understanding and cost-effectiveness.',
    buyerChallenge: 'Mission-driven organizations balance tight timelines and budgets, and often need a technology partner who can advise as well as build. A failed platform launch costs donor trust as well as money.',
    considerations: [
      { title: 'Advice before build', text: 'Fractional CTO and product strategy support helps you decide what to build — and what not to.' },
      { title: 'Purpose-built platforms', text: 'Portfolio includes volunteer management, reentry management and disaster care platforms.' },
      { title: 'Vetting partners', text: 'Our team has published guidance on technology partner red flags for nonprofits.' },
    ],
    capabilities: ['technology-advisory-partnership', 'custom-software-development', 'test-automation'],
    caseStudies: ['social-enterprise-org', 'increasing-regression-test-coverage-by-15x'],
    evidenceNote: 'Live page embeds a client video testimonial (VocalVideo). Keep, caption and re-approve.',
    primaryCta: contact, personas: { primary: 'Nonprofit / mission-driven leader', secondary: 'SMB Founder / COO' },
    seo: { title: 'Technology Partner for Nonprofits and Social Impact | QualityWorks', description: 'Advisory, custom software and QA for mission-driven organizations, including Shared Harvest and Children’s Miracle Network Hospitals.' },
    contentDepth: 'full', provenance: live('social-impact'),
  },
  // ── PROPOSED audience pages: new prototype copy, not in the live navigation (pending QM-41 approval)
  {
    slug: 'public-sector', path: '/industries/public-sector/', name: 'Public Sector & Utilities', status: 'proposed',
    heroTitle: 'Quality engineering for public agencies and utilities',
    heroLede: 'Capability statements, documented approaches and verifiable outcomes for organizations that must account for every system change.',
    buyerChallenge: 'Public bodies and regulated utilities modernize under scrutiny: requirements are formal, audit trails matter, and late QA involvement turns into schedule and budget risk. Procurement teams need clear capability statements and evidence they can verify.',
    considerations: [
      { title: 'Evidence you can verify', text: 'Published work for the Washington Suburban Sanitary Commission (WSSC), a large US water and wastewater utility, piloted AI-powered test case generation with the utility’s QA team.' },
      { title: 'Documented, requirement-based testing', text: 'Approaches are built around requirement traceability, test documentation and coverage metrics that can be reviewed by oversight teams.' },
      { title: 'Human review of AI outputs', text: 'Where AI generates test assets, QA engineers review them; PRISM™ provides a structured way to evaluate AI outputs.' },
      { title: 'Procurement information', text: 'Certifications (WBE, MBE, WOSB), NAICS codes, contract vehicles and a downloadable capability statement are NOT shown until verified documents are supplied — see open question Q-07.' },
    ],
    capabilities: ['test-automation', 'full-stack-testing', 'non-functional-testing', 'ai-governance'],
    products: ['qualitywatcher-ai-tools', 'prism'],
    caseStudies: ['ai-powered-test-case-generation-wssc', 'building-a-roadmap-to-continuous-improvement'],
    evidenceNote: 'The U.S. Navy AI Augmented Testing (AIAT) Challenge (administered with Palmetto Tech Bridge) was a competition prize, not a contract award, and must be described that way.',
    primaryCta: { label: 'Make a procurement inquiry', href: '/contact-us/?topic=procurement', kind: 'primary' },
    personas: { primary: 'Government / public-sector procurement and technology decision-maker', secondary: 'Enterprise CTO' },
    seo: { title: 'Software Quality for Public Agencies and Utilities | QualityWorks', description: 'Requirement-based testing, test automation and AI-assisted QA for public agencies and utilities, with published work for WSSC.' },
    contentDepth: 'full', provenance: proposed('New page for Persona C. Not in live navigation; needs QM-41 approval and verified procurement documents.'),
  },
  {
    slug: 'small-business', path: '/industries/small-business/', name: 'Small & Mid-Size Businesses', status: 'proposed',
    heroTitle: 'Practical AI and software for growing businesses',
    heroLede: 'Start with the problem, not the technology. We help you decide whether you need a ready-made AI agent, a custom build, or neither.',
    buyerChallenge: 'Founders and operators are told AI will fix everything, but budgets are finite. The real questions are where to begin, what implementation involves, and how to avoid paying for something you do not need.',
    considerations: [
      { title: 'Common workflow? Start with an agent', text: 'Lead follow-up, scheduling and support FAQs are covered by named agents on the Agents as a Service marketplace, with setup support included.' },
      { title: 'Unique process? Consider custom', text: 'If the workflow is specific to your business or customer-facing, custom AI solutions or software development fit better.' },
      { title: 'Not sure? Get advice first', text: 'A fractional CTO conversation can save a purchase. We will say so if you do not need one.' },
    ],
    capabilities: ['ai-service', 'custom-software-development', 'technology-advisory-partnership'],
    products: ['agents-as-a-service'],
    caseStudies: ['social-enterprise-org', 'transforming-workforce-development-through-modern-technology'],
    primaryCta: { label: 'Help me choose', href: '/contact-us/?topic=smb-ai', kind: 'primary' },
    personas: { primary: 'SMB Founder / COO', secondary: 'Marketing / Operations leader' },
    seo: { title: 'AI and Software for Small Businesses | QualityWorks', description: 'Decide between a ready-made AI agent, custom software or advice first. Practical AI adoption for small and mid-size businesses.' },
    contentDepth: 'full', provenance: proposed('New audience page for Personas D and E. Needs QM-41 approval.'),
  },
  // ── Live sectors filled from the live industry pages on 1 Dec 2026 (previously summary records). Considerations are
  //    the three benefit tiles on each live page; hero lede = the live page's subtitle; challenge = its intro copy.
  {
    slug: 'insurance', path: '/industries/insurance/', name: 'Insurance', status: 'live',
    heroTitle: 'Making quality work for insurance',
    heroLede: 'Targeted insurance solutions: reliable, consistent digital experiences built on accurate policies, claims and compliance.',
    buyerChallenge: 'Insurance institutions need to provide customers with reliable and consistent digital experiences. To operate, your institution needs to trust the accuracy of your policy documentation, claim processing and compliance with regulations, and every system must work with the highest level of accuracy to keep clients’ confidence and trust.',
    considerations: [
      { title: 'Save time and money with test automation', text: 'Strategic implementation of automation increases testing coverage and frees up staff to tackle additional critical tasks.' },
      { title: 'Secure important data and client information', text: 'Secure operations and systems protect your organization and clients from unnecessary exposure to risk and the challenges of inaccurate data.' },
      { title: 'Agile responses to changing needs', text: 'To provide the responsive service your clients expect, we can provide agile support or transformation support to upskill your team and allow them to reach their potential.' },
    ],
    capabilities: ['full-stack-testing', 'test-automation', 'digital-agile-transformation'],
    caseStudies: ['insurance-faster-to-market'],
    primaryCta: contact, personas: { primary: 'Enterprise CTO / VP Engineering', secondary: 'QA Director' },
    seo: { title: 'Software Quality for Insurance | QualityWorks', description: 'QA, test automation and data security for insurers: accurate policies, claims processing and regulatory compliance, with agile support for your teams.' },
    contentDepth: 'full', provenance: live('insurance', 'Copy structured from the live page on 1 Dec 2026 (benefit tiles kept nearly verbatim; client testimonials on the live page not reused).'),
  },
  {
    slug: 'logistics', path: '/industries/logistics/', name: 'Logistics', status: 'live',
    heroTitle: 'Making quality work for logistics',
    heroLede: 'Getting things done while keeping schedule and budget in focus.',
    buyerChallenge: 'Logistics-driven businesses routinely balance tight timelines and supply chain challenges, and need technology that meets complex needs and works consistently. Operations must run smoothly to prevent service disruptions and delays, whether the work is a product launch, supply chain optimization, process improvement or data quality.',
    considerations: [
      { title: 'Achieve consistent results', text: 'Ensure clients experience positive outcomes consistently by creating a testing approach that eliminates critical errors and grows iteratively to address changing systems.' },
      { title: 'Approach challenges with confidence', text: 'Deliver flawless digital user experiences and avoid frustration and complaints by creating a culture committed to quality and agile approaches.' },
      { title: 'Release features faster', text: 'Eliminate process bottlenecks to provide the features that make your business work efficiently and smoothly.' },
    ],
    capabilities: ['api-cloud-services-testing', 'test-automation'],
    caseStudies: ['api-test-automation-for-european-delivery-company'],
    primaryCta: contact, personas: { primary: 'Enterprise CTO / VP Engineering', secondary: 'QA Director' },
    seo: { title: 'Software Quality for Logistics | QualityWorks', description: 'Testing and automation for logistics: consistent systems, fewer service disruptions and faster releases, as delivered for DPD’s API test automation.' },
    contentDepth: 'full', provenance: live('logistics', 'Copy structured from the live page on 1 Dec 2026 (benefit tiles kept nearly verbatim; client testimonials on the live page not reused).'),
  },
  {
    slug: 'media-entertainment', path: '/industries/media-entertainment/', name: 'Media & Entertainment', status: 'live',
    heroTitle: 'Making quality work for media and entertainment',
    heroLede: 'Create streamlined and smooth experiences for your audience and customers.',
    buyerChallenge: 'Audiences want viewing experiences that work intuitively across platforms, with consistent features and functions, and they expect top-tier digital experiences, especially at peak moments like blockbuster presales. Delivering them takes a team that knows how to use testing, automation and API integrations to build strong systems while saving time and money.',
    considerations: [
      { title: 'Provide quality streaming experiences', text: 'Deliver flawless digital user experiences and avoid frustration and complaints.' },
      { title: 'Find critical bugs before your audience', text: 'Keep your audience engaged by finding and resolving critical bugs before they can impact customer experience.' },
      { title: 'Better testing coverage with automation', text: 'By automating test cases, the speed and coverage of testing increase, freeing up staff to tackle more critical tasks.' },
    ],
    capabilities: ['non-functional-testing', 'test-automation'],
    caseStudies: ['leading-entertainment-platform-with-site-reliability-engineering', 'telecom-automation', 'address-quality-gaps'],
    primaryCta: contact, personas: { primary: 'Enterprise CTO / VP Engineering', secondary: 'QA Director' },
    seo: { title: 'Software Quality for Media & Entertainment | QualityWorks', description: 'Performance, automation and reliability testing for media and entertainment platforms that must hold up for demanding audiences and peak moments.' },
    contentDepth: 'full', provenance: live('media-entertainment', 'Copy structured from the live page on 1 Dec 2026 (benefit tiles kept nearly verbatim; client testimonials on the live page not reused).'),
  },
  {
    slug: 'retail', path: '/industries/retail/', name: 'Retail', status: 'live',
    heroTitle: 'Making quality work for retail',
    heroLede: 'Diverse experts focused on innovative solutions to meet ecommerce goals, needs and timelines.',
    buyerChallenge: 'To address the challenges and speed of the digital era, retail and ecommerce businesses need flexible, innovative technology consultants who understand both internal and external audiences, so processes work smoothly and data stays accurate and secure. Commit to quality: doing it right, every time.',
    considerations: [
      { title: 'Avoid costly critical errors', text: 'Critical errors can stop shoppers in their tracks. By committing to a culture of quality and effective testing practices, you can keep shoppers coming back to your ecommerce platforms.' },
      { title: 'New features faster', text: 'Deliver the features your customers want and expect at a faster rate with support for your testing and digital transformation needs.' },
      { title: 'Testing capacity and automation support', text: 'By automating testing processes, testing coverage and testing speed increase.' },
    ],
    capabilities: ['test-automation', 'full-stack-testing'],
    caseStudies: ['accelerating-confidence-qa-modernization-for-wisyncos-digital-ecosystem'],
    primaryCta: contact, personas: { primary: 'Enterprise CTO / VP Engineering', secondary: 'QA Director' },
    seo: { title: 'Software Quality for Retail | QualityWorks', description: 'Ecommerce and retail QA: fewer critical errors at checkout, faster feature releases and automated testing capacity, as delivered for the Wisynco Group.' },
    contentDepth: 'full', provenance: live('retail', 'Copy structured from the live page on 1 Dec 2026 (benefit tiles kept nearly verbatim; client testimonials on the live page not reused).'),
  },
  {
    slug: 'technology', path: '/industries/technology/', name: 'Technology', status: 'live',
    heroTitle: 'Making quality work for technology companies',
    heroLede: 'Innovative, customized solutions that get things done while keeping schedule and budget a priority.',
    buyerChallenge: 'Expectations for technology businesses keep rising with the complexity of what technology can do. Change is constant, so you need consultants who bring solutions, understand the importance of responsiveness and take time to learn your unique goals before customizing a roadmap or project plan.',
    considerations: [
      { title: 'Achieve consistent results', text: 'Ensure clients experience positive outcomes consistently by creating a testing approach that eliminates critical errors and grows iteratively to address changing systems.' },
      { title: 'Approach challenges with confidence', text: 'Deliver flawless digital user experiences and avoid frustration and complaints by creating a culture committed to quality and agile approaches.' },
      { title: 'Release features faster', text: 'Eliminate process bottlenecks and critical errors to provide the features that make your business work efficiently and smoothly.' },
    ],
    capabilities: ['custom-software-development', 'test-automation'],
    caseStudies: ['how-automation-saved-big-bucks-and-drove-faster-app-releases', 'transforming-workforce-development-through-modern-technology'],
    primaryCta: contact, personas: { primary: 'Enterprise CTO / VP Engineering', secondary: 'QA Director' },
    seo: { title: 'Software Quality for Technology | QualityWorks', description: 'Testing, automation and custom development for technology companies that need responsive partners and faster, error-free releases.' },
    contentDepth: 'full', provenance: live('technology', 'Copy structured from the live page on 1 Dec 2026 (benefit tiles kept nearly verbatim; client testimonials on the live page not reused).'),
  },
];

// Header photographs (visual revision, docs/15-visual-revision.md). Ids refer to src/data/peopleImagery.ts;
// every photo is already published on the matching live-site industry page or section. Public sector,
// small business and media & entertainment have no suitable photograph of people on the live site, so
// they keep the text-only header and are listed as required assets in docs/15 §6.
const HERO_IMAGES: Record<string, string> = {
  'finance-banking': 'finance-client-meeting',
  healthcare: 'healthcare-pharmacy',
  'social-impact': 'social-impact-volunteers',
  insurance: 'insurance-advisor',
  logistics: 'logistics-warehouse',
  retail: 'retail-ecommerce',
  technology: 'px-5439477',
  // Added 26 Nov 2026 (Janique: "Find a human to put here too"); Pexels stock, see peopleImagery.ts.
  'public-sector': 'px-7841416',
  'small-business': 'px-5439456',
  'media-entertainment': 'px-8761528',
};
for (const ind of industries) ind.heroImage = HERO_IMAGES[ind.slug];

/** Find an industry/audience record by slug; undefined when not found. */
export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
