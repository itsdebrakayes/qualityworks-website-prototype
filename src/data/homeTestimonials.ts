/**
 * HOMEPAGE TESTIMONIALS — real client quotes for the homepage TestimonialStage (Stacy Kirk, 2 Dec 2026
 * walkthrough 7:45 to 8:35: "let's start pulling those people together. Ron Hickey just did a quote ... on our
 * Instagram ... I think Dr. Nanefua, she gave one ... search on the word testimonials").
 *
 * HONESTY RULES
 *   - Quotes are VERBATIM from a public source (sourceUrl). Excerpts keep the speaker's own words; "..." marks
 *     a cut. Nothing is paraphrased or invented.
 *   - No stock or AI portrait is ever paired with a real person. Until the person supplies (or approves) their
 *     own photo, `photo` is undefined and the stage shows a monogram tile, flagged "Portrait needed".
 *   - `gaps` lists what is still missing (permission, title check, portrait). Review builds show it on the
 *     slide; release builds mark every record with gaps as a release blocker.
 *   - `missing: true` is a slot Stacy asked for whose quote we could not find. It renders in REVIEW builds only,
 *     as a visible gap card, and never in RELEASE builds.
 */
export interface HomeTestimonial {
  quote?: string;
  name: string;
  role?: string;
  org?: string;
  industry?: string;
  /** peopleImagery id of the person's OWN approved photo; undefined until supplied. */
  photo?: string;
  sourceUrl?: string;
  sourceNote: string;
  gaps: string[];
  missing?: boolean;
}

export const homeTestimonials: HomeTestimonial[] = [
  {
    missing: true, name: 'Ron Hickey',
    sourceNote: 'Stacy Kirk (2 Dec 2026): a recent quote published on the QualityWorks Instagram. Not found in the website, Drive or public web search on 3 Dec 2026.',
    gaps: ['Quote text (verbatim from the Instagram post)', 'Role and company as they want them shown', 'Portrait (their own photo)', 'Written permission to use on the website'],
  },
  {
    // Spelling and role exactly as shown on the public Vocal Video page. Stacy said "Dr. Nanefua"; the page
    // shows no "Dr." title, so the title is not added until it is confirmed.
    name: 'NanaEfua Afoh-Manin', role: 'CEO', org: 'Shared Harvest', industry: 'Social impact',
    quote: 'I don’t think we could have asked for a better agency to start up with. … They obviously care about our product and the work that we’re doing.',
    sourceUrl: 'https://vocalvideo.com/v/qualityworks-consulting-group-llc-client-reviews-nanaefua-afoh-manin',
    sourceNote: 'Video testimonial, 14 Mar 2023 (Vocal Video transcript, excerpt).',
    gaps: ['Confirm this is the "Dr. Nanefua" Stacy meant, and whether to show "Dr." (the source page does not)', 'Confirm current role', 'Portrait (their own photo)', 'Permission to use the excerpt on the new site'],
  },
  {
    name: 'Dr. Bettye Walker', role: 'CEO', org: 'A-MAN, Inc.', industry: 'Education',
    quote: 'The QualityWorks team took our Android educational app idea and made it a reality. They effectively managed ideation, tech team sourcing, requirements, and timelines throughout the project. They helped us innovate, simplify, and execute so we could meet our deliverables and budget.',
    sourceUrl: 'https://qualityworkscg.com/',
    sourceNote: 'Published on the live homepage carousel (retrieved 17 Nov 2026).',
    gaps: ['Confirm title (aman.org describes Dr. Walker as developer and director of the founding research project; "CEO" is as published on our live site)', 'Portrait (their own photo)', 'Re-approval for the new site'],
  },
  {
    name: 'Mark', role: 'Sr. Product Manager', org: 'Dunmor',
    quote: 'The biggest difference between QualityWorks and other quality service providers is that QualityWorks serves as a group of experts, and they leverage their whole community to really establish refined and robust quality processes within your organization.',
    sourceUrl: 'https://qualityworkscg.com/',
    sourceNote: 'Published on the live homepage carousel (retrieved 17 Nov 2026).',
    gaps: ['Surname (published as first name only)', 'Confirm Mark is still at Dunmor', 'Portrait (their own photo)', 'Re-approval for the new site'],
  },
  {
    name: 'Brendan Flannery', role: 'QA Director', org: 'Fandango.com', industry: 'Media & entertainment',
    quote: 'QualityWorks was able to quickly provide us with skilled resources aligned with our immediate needs and budget. Their consultants played a critical role in meeting our project milestones and provided quality service and communication throughout the project release and beyond.',
    sourceUrl: 'https://qualityworkscg.com/',
    sourceNote: 'Published on the live homepage carousel (retrieved 17 Nov 2026).',
    gaps: ['Confirm current role (Stacy: some existing quotes are old)', 'Portrait (their own photo)', 'Re-approval for the new site'],
  },
];
