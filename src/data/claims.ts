import type { Claim } from './types';

/**
 * CLAIMS REGISTER — every number, award or comparative claim displayed in the prototype must
 * reference an entry here. Components render the claim id as a review annotation
 * (toggle "Review annotations" in the prototype bar).
 *
 * All entries below were found on the live public site on 2026-11-17. Being published is NOT the
 * same as being approved for the rebuild: every claim needs the measurement context confirmed
 * by its owner (approval: 'published-live').
 *
 * WHY: CONTRIBUTING.md rule 3 makes this the single source for every number, award and
 *   certification, so reviewers can trace each one to its source and its measurement context.
 *
 * EXPORTS AND CONSUMERS
 *   claims     the register. Rendered in full at /prototype/claims/ (src/pages/prototype/claims.astro,
 *              review builds only).
 *   claimById  lookup used by components/StatBlock.astro (throws if a stat has no claim) and
 *              components/ClaimRef.astro (throws on an unknown id), so a typo fails the build.
 *
 * RELEASE BEHAVIOUR: StatBlock drops, in release builds, every stat whose claim has a
 *   `verification` value set; ClaimRef annotations exist only in review builds.
 *
 * HOW TO ADD A CLAIM (CONTRIBUTING.md §4.4)
 *   Append a record with the next unused id (CNN, never reuse or renumber): statement as displayed,
 *   value, context (who/what/when, sample, baseline, or what is unknown), sourceUrl, evidence (the
 *   exact wording found at the source) and approval. Set `verification: 'required-before-launch'`
 *   when the measurement is not verified. Then reference it with <StatBlock> or <ClaimRef id="…" />.
 *
 * GOTCHAS
 *   - Do not change a statement to sound stronger than its evidence; the register exists to stop that.
 *   - The `context` text is shown to reviewers; keep it factual and dated ("checked 2026-11-18").
 */
// C01–C19: all found on the live public site (homepage, About, service/industry pages, QualityWatcher AI Tools, case
// studies, news posts), retrieved 2026-11-17 with some labels re-checked 2026-11-18. All are
// 'published-live' (not yet approved for the rebuild). Ids are permanent.
export const claims: Claim[] = [
  { id: 'C01', statement: '16+ years of quality-driven development', value: '16+', context: 'Years since founding (2010).', sourceUrl: 'https://qualityworkscg.com/', evidence: 'Homepage counter "16+ Years of quality-driven development"; About: "Founded in 2010".', approval: 'published-live' },
  { id: 'C02', statement: '90% increase in quality releases (avg. per client)', value: '90%', context: 'Average per client (label attached to this metric on the live homepage — checked 2026-11-18). Sample, period and definition of "quality release" not stated. MEASUREMENT CONTEXT REQUIRES VERIFICATION BEFORE LAUNCH; not independently verified.', sourceUrl: 'https://qualityworkscg.com/', evidence: 'Homepage counter (data-number="90").', approval: 'published-live', verification: 'required-before-launch' },
  { id: 'C03', statement: '$30M cost savings through automation', value: '$30M', context: 'Aggregate total — not labelled “average per client” on the live site (checked 2026-11-18). Client set and period not stated. MEASUREMENT CONTEXT REQUIRES VERIFICATION BEFORE LAUNCH; not independently verified.', sourceUrl: 'https://qualityworkscg.com/', evidence: 'Homepage counter (data-number="30", prefix $, suffix M).', approval: 'published-live', verification: 'required-before-launch' },
  { id: 'C04', statement: '80% faster time to market (avg. per client)', value: '80%', context: 'Average per client (label attached to this metric on the live homepage — checked 2026-11-18). Baseline not stated. MEASUREMENT CONTEXT REQUIRES VERIFICATION BEFORE LAUNCH; not independently verified.', sourceUrl: 'https://qualityworkscg.com/', evidence: 'Homepage counter (data-number="80").', approval: 'published-live', verification: 'required-before-launch' },
  { id: 'C05', statement: 'Regression cycles from 4 days to 45 minutes', value: '4 days to 45 min', context: 'JMMB Group engagement.', sourceUrl: 'https://qualityworkscg.com/case-study/jmmb-group-leverages-automation-best-practices/', evidence: '"Faster turnaround time for regression testing going from 4 days to 45 minutes"', approval: 'published-live' },
  { id: 'C06', statement: 'Nearly 500 testing hours saved weekly', value: '~500 h/week', context: 'Telecom client, across several projects. Homepage states "498 testing hours weekly".', sourceUrl: 'https://qualityworkscg.com/case-study/telecom-automation/', evidence: '"Nearly 500 hours saved weekly by automating quality testing across several projects"', approval: 'published-live' },
  { id: 'C07', statement: 'Test cases created 10× faster with proprietary AI tools', value: '10×', context: 'Average result per client project (per QualityWatcher AI Tools page footnote).', sourceUrl: 'https://qualityworkscg.com/qualitywatcher-ai-tools/', evidence: '"10X reduction in time to create test cases … *These metrics represent our average result per client project"', approval: 'published-live' },
  { id: 'C08', statement: 'Automated tests written in 3× less time', value: '3×', context: 'Average result per client project.', sourceUrl: 'https://qualityworkscg.com/qualitywatcher-ai-tools/', evidence: '"3X reduction in time to create an automated test"', approval: 'published-live' },
  { id: 'C09', statement: '80% accelerated automation debugging', value: '80%', context: 'Average result per client project.', sourceUrl: 'https://qualityworkscg.com/qualitywatcher-ai-tools/', evidence: '"80% accelerated automation debugging"', approval: 'published-live' },
  { id: 'C10', statement: 'First Prize, U.S. Navy AI Augmented Testing (AIAT) Challenge', value: 'Award', context: 'Company news post, 27 Apr 2026. Prize challenge administered by PEO MLB in partnership with Palmetto Tech Bridge; $75,000 prize. A competition prize, not a contract award. Shown only in the Recognition section, linked to the news post.', sourceUrl: 'https://qualityworkscg.com/qualityworks-wins-us-navy-ai-testing-challenge/', evidence: 'Post body: “First Prize in the U.S. Navy’s Artificial Intelligence Augmented Testing (AIAT) Prize Challenge, administered by the Program Executive Office for Manpower, Logistics and Business Solutions (PEO MLB) in partnership with Palmetto Tech Bridge.” The post title used a different, incorrect challenge name (corrected, R-01). Issuer confirmation not obtained.', approval: 'published-live' },
  { id: 'C11', statement: 'Inc. Best in Business 2025', value: 'Award', context: 'Company news post, 19 Dec 2025.', sourceUrl: 'https://qualityworkscg.com/qualityworks-wins-inc-best-in-business-2025-award/', evidence: 'Post title "QualityWorks Wins Inc. Best in Business 2025 Award".', approval: 'published-live' },
  { id: 'C12', statement: 'Clutch: Top Automation Testing, Top Compliance Testing, Top Recovery/Reliability Testing', value: 'Badges', context: 'Badge years not shown on site; confirm validity period with Clutch.', sourceUrl: 'https://qualityworkscg.com/', evidence: 'Homepage awards strip image alts: "Top Automation Testing Award", "Top Reliability Testing", "Top Compliance Testing Company", "Top Global Recovery Testing Company".', approval: 'published-live' },
  { id: 'C13', statement: 'WBE, MBE and WOSB certified', value: 'Certifications', context: 'Certifying bodies, numbers and expiry dates not shown — required before use on a public-sector page.', sourceUrl: 'https://qualityworkscg.com/about-us/', evidence: 'About: "As a WBE (Women Business Enterprise), MBE (Minority Business Enterprise), WOSB (Women-Owned Small Business) certified company"', approval: 'published-live' },
  { id: 'C14', statement: 'Black-owned, woman-led software solutions firm founded in 2010', value: 'Ownership', verification: 'wording-approval-needed', context: 'Company description. The live About page uses lowercase “black-owned, woman-led”; the prototype capitalises “Black”. Approved wording (capitalisation, and whether ownership is stated on the homepage) must be confirmed by Janique — C14 records the source only, not approval.', sourceUrl: 'https://qualityworkscg.com/about-us/', evidence: 'About: "Founded in 2010, QualityWorks is a black-owned, woman-led software solutions firm"', approval: 'published-live' },
  { id: 'C15', statement: 'Clients in the US, UK, Latin America and the Caribbean', value: 'Regions', context: 'Company description.', sourceUrl: 'https://qualityworkscg.com/about-us/', evidence: 'About: "serving clients in the US, UK, Latin America, and the Caribbean"', approval: 'published-live' },
  { id: 'C16', statement: '3.5× testing capacity; one senior QA engineer managing AI agents', value: '3.5×', context: 'Managed AI Test Squad marketing claim; measurement method not published.', sourceUrl: 'https://qualityworkscg.com/services/ai-test-squad/', evidence: '"One senior QA engineer manages AI agents to deliver the testing capacity of 3.5 traditional testers."', approval: 'published-live' },
  { id: 'C17', statement: 'PRISM™ — proprietary 10-dimension framework, A+–F grade', value: '10 dimensions', context: 'Product description from the homepage teaser; confirmed by the PRISM Method whitepaper (2026, supplied 7 Dec 2026), which names all ten dimensions and the A+ to F QualityMeter.', sourceUrl: 'https://qualityworkscg.com/', evidence: '"Our proprietary 10-dimension framework evaluates AI-generated outputs in production — translating complex model behavior into a clear A+–F grade"', approval: 'published-live' },
  { id: 'C18', statement: 'ISTQB-certified test engineers', value: 'Certification', context: 'Individual certifications; confirm current headcount before reuse.', sourceUrl: 'https://qualityworkscg.com/services/api-cloud-services-testing/', evidence: '"We provide your team with ISTQB-certified test engineers"', approval: 'published-live' },
  { id: 'C19', statement: 'HIPAA compliance training and monthly cybersecurity training for teams', value: 'Training', context: 'Applies to healthcare engagements; confirm scope and records.', sourceUrl: 'https://qualityworkscg.com/industries/healthcare/', evidence: '"We provide diverse teams with significant HIPAA compliance training along with monthly cybersecurity training"', approval: 'published-live' },
];

/** Find a claim by id (e.g. 'C05'); undefined when the id is not registered. */
export const claimById = (id: string) => claims.find((c) => c.id === id);
