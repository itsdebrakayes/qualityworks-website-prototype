/**
 * SERVICES: every service, engagement model, assessment and program page, plus the three homepage
 * buyer pathways.
 *
 * WHAT: one `Service` record per page, rendered by components/templates/ServiceTemplate.astro.
 *   Copy is structured from the live pages (provenance 'live-site-copy', retrieved 2026-11-17; the
 *   eleven records completed on 30 Nov 2026 were re-read that day and carry retrievedAt NOV30).
 *   FAQ items marked 'proposed-copy' are new wording awaiting approval; each record's provenance
 *   note lists its proposed parts and any live claims kept or omitted.
 *
 * ROUTING (by `path` prefix)
 *   /services/…           src/pages/services/[slug].astro (one route per record under /services/)
 *   /engagement-models/…  src/pages/engagement-models/[slug].astro
 *   /maturity-assessments/ and /innovation-tourism/  their own page files, which look the record up
 *                         with serviceBySlug().
 *
 * EXPORTS AND CONSUMERS
 *   services           all records. Used by the two [slug] routes above, /services/,
 *                      /engagement-models/ and ServiceTemplate (sibling services in the same group).
 *   serviceBySlug      /industries/[slug]/ ("Services that apply"), the case-study list and detail
 *                      pages (service tags), /maturity-assessments/, /innovation-tourism/, design system.
 *   servicesByPathway  homepage pathway sections.
 *   pathways           the three homepage pathway cards; also used on /services/.
 *
 * HOW TO ADD A SERVICE (CONTRIBUTING.md §4.1): copy a record in the right pathway section; set slug,
 *   path (keep the legacy WordPress URL), group (must equal a navigation group heading), pathway,
 *   kind and icon (a name from components/Icon.astro). Write cardSummary, buyerProblem, heroTitle,
 *   heroLede and at least one capability. Add FAQs/considerations only as approved or clearly
 *   marked proposed copy. Then add the link to navigation.ts.
 *
 * GOTCHAS
 *   - `contentDepth: 'summary'` records show a visible migration notice (a release blocker) and are
 *     left out of homepage pathway lists and "related services". Every record is 'full' since
 *     30 Nov 2026; use 'summary' only for a page whose copy has not been structured yet.
 *   - Related slugs (case studies, products, industries) that do not exist are silently dropped.
 *   - Claim ids in `claims` must exist in claims.ts or ClaimRef fails the build.
 *   - Do not add unverifiable statistics: see the digital-agile-transformation provenance note.
 */
import type { Service, Provenance } from './types';

// Provenance for copy taken from the live page at `path` on qualityworkscg.com (retrieved 2026-11-17
// unless `retrievedAt` says otherwise). 'published-live' = on the site today; re-approval needed before
// reuse. `note` records caveats.
const live = (path: string, note?: string, retrievedAt = '2026-11-17'): Provenance => ({
  source: 'live-site-copy', approval: 'published-live', sourceUrl: `https://qualityworkscg.com${path}`, retrievedAt, note,
});
// Retrieval date of the live pages re-read to complete the former summary records.
const NOV30 = '2026-11-30';
// Provenance for new wording (FAQ answers and other copy not on the live page), awaiting approval.
const proposed = (note?: string): Provenance => ({ source: 'proposed-copy', approval: 'pending-approval', note });

// Primary CTA to the contact page with a service-specific label (default 'Talk to an expert').
const contact = (label = 'Talk to an expert') => ({ label, href: '/contact-us/', kind: 'primary' as const });

/**
 * Shared delivery approach used on the live testing pages (Assess → Strategize → Enable → Optimize).
 * Reused as the `process` of several testing services, including the security, accessibility and UX
 * testing pages at the end of the list (Performance Testing has its own live four-step approach).
 */
const testingApproach = [
  { title: 'Assess', text: 'Evaluate your organization’s test maturity to formulate the best customized test approach based in reality.' },
  { title: 'Strategize', text: 'Solidify your test approach with high-level test plans and strategies incorporating diverse perspectives.' },
  { title: 'Enable', text: 'Implement test strategy with a focus on team empowerment and continuous process improvement.' },
  { title: 'Optimize', text: 'Create a roadmap using continuous feedback loops and other agile best practices, and implement measures for optimizing system performance and security.' },
];

/** Every service-type page record, grouped by pathway (see the divider comments). */
export const services: Service[] = [
  // ───────────────────────────── IMPROVE SOFTWARE QUALITY ─────────────────────────────
  // pathway 'quality': testing services, the Managed AI Test Squad program and Maturity Assessments.
  {
    slug: 'test-automation', path: '/services/test-automation/', name: 'Test Automation', kind: 'service', pathway: 'quality', group: 'Improve Software Quality', icon: 'automation',
    cardSummary: 'Custom web and mobile automation frameworks, integrated with your pipeline, with your team trained to own them.',
    buyerProblem: 'Manual regression is slowing releases and defects are found late.',
    heroTitle: 'Allow automation to save your team time and money',
    heroLede: 'Deliver higher-quality results in less time by building automation planning into your quality efforts and building your team’s automation skills. Our tools, like QualityWatcher, use AI to speed up test creation.',
    primaryCta: contact('Talk to an automation expert'),
    secondaryCta: { label: 'Read the Swagbucks case study', href: '/case-studies/how-automation-saved-big-bucks-and-drove-faster-app-releases/', kind: 'secondary' },
    challenge: 'When every release depends on a manual regression pass, teams trade speed for confidence. Defects surface late, testers repeat the same checks each cycle, and automation that does exist is brittle or owned by one person.',
    capabilities: [
      { title: 'Mobile test automation', text: 'Full-suite automated testing for mobile apps, with frameworks that integrate open-source tools for broader coverage.' },
      { title: 'Web test automation', text: 'Custom web automation frameworks built on industry best practices, tools and technologies.' },
      { title: 'Automation training & team support', text: 'We assess your needs, build maintainable frameworks and upskill your internal team so the capability stays with you.' },
      { title: 'Performance testing', text: 'Using tools like JMeter and BlazeMeter, we detect and correct performance issues and improve resilience.' },
    ],
    process: [
      { title: 'Discover', text: 'We assess your current QA process to understand the areas that would benefit most from automation.' },
      { title: 'Define', text: 'We define an automation strategy for your platform that integrates tests, tools and pipelines.' },
      { title: 'Execute', text: 'We deploy and maintain the solution to support continuous delivery, train your team and implement monitoring.' },
    ],
    considerations: [
      { audience: 'Engineering leaders', text: 'Automation is scoped to the workflows with the highest release risk first, and runs in your CI pipeline so results are visible to the whole team.' },
      { audience: 'QA directors', text: 'Your testers are trained alongside our engineers. The goal is a framework your team can maintain without us.' },
      { audience: 'Where humans stay in the loop', text: 'AI-assisted test generation produces drafts; QualityWorks engineers and your testers review every generated test before it enters the suite.' },
    ],
    relatedCaseStudies: ['how-automation-saved-big-bucks-and-drove-faster-app-releases', 'jmmb-group-leverages-automation-best-practices', 'telecom-automation'],
    relatedProducts: ['qualitywatcher-ai-tools'],
    relatedIndustries: ['finance-banking', 'media-entertainment'],
    faqs: [
      { q: 'What does test automation from QualityWorks include?', a: 'Assessment of your current QA process, an automation strategy for your platform, framework build-out for web, mobile or API layers, CI/CD integration, and training so your team can maintain the suite.', provenance: { source: 'proposed-copy', approval: 'pending-approval', note: 'Summarises live page sections; FAQ is new.' } },
      { q: 'Do you replace our QA team?', a: 'No. Engagements are designed to leave your team more capable. At JMMB, manual testers were trained to write and run automated tests.', provenance: { source: 'live-site-copy', approval: 'published-live', sourceUrl: 'https://qualityworkscg.com/' } },
      { q: 'Which tools do you use?', a: 'We select tools to fit your stack. Published engagements have used Selenium, Java, TestNG and TeamCity, and JMeter and BlazeMeter for performance.', provenance: { source: 'live-site-copy', approval: 'published-live', note: 'From Swagbucks case study and Test Automation page.' } },
    ],
    claims: ['C05', 'C06'],
    personas: { primary: 'QA Director', secondary: 'Enterprise CTO / VP Engineering' },
    seo: { title: 'Test Automation Services | QualityWorks', description: 'Web, mobile and API test automation frameworks integrated with your CI pipeline, plus training so your team owns the suite. Talk to a QualityWorks automation expert.' },
    contentDepth: 'full', provenance: live('/services/test-automation/'),
  },
  {
    slug: 'full-stack-testing', path: '/services/full-stack-testing/', name: 'Full-Stack Testing', kind: 'service', pathway: 'quality', group: 'Improve Software Quality', icon: 'layers',
    cardSummary: 'Manual, automated, API, security and performance testing as one managed quality practice.',
    buyerProblem: 'Quality responsibilities are split across tools and teams, so gaps appear between layers.',
    heroTitle: 'Full-stack testing solutions',
    heroLede: 'Ensure product quality from start to finish with testing catered to where you are in the project lifecycle — from manual testing to security testing.',
    primaryCta: contact('Book a consultation'),
    secondaryCta: { label: 'See the CMN case study', href: '/case-studies/increasing-regression-test-coverage-by-15x/', kind: 'secondary' },
    challenge: 'Most quality gaps live between layers: UI tests pass while an API contract breaks, or functional suites are green while performance degrades under load.',
    capabilities: [
      { title: 'Test automation', text: 'We define, customize and integrate automated test frameworks into your testing pipeline.' },
      { title: 'API & cloud testing', text: 'Verify security, reliability and performance directly by automating and integrating API tests.' },
      { title: 'Web & mobile testing', text: 'Manual and automated coverage for iOS and Android applications using our mobile labs.' },
      { title: 'Agile test assessment & strategy', text: 'Our Agile and Test Delivery Maturity Assessment identifies QA and process gaps and produces a maintainable strategy.' },
      { title: 'Security testing', text: 'Controlled-environment testing to identify and exploit vulnerabilities, complemented by the Posture cyber risk platform.' },
      { title: 'Performance testing', text: 'Identify and resolve bottlenecks so applications scale to peak loads.' },
      { title: 'Manual testing', text: 'Confirm your product meets business specifications and user needs, with AI-assisted test case creation via QualityWatcher.' },
    ],
    process: testingApproach,
    relatedCaseStudies: ['increasing-regression-test-coverage-by-15x', 'address-quality-gaps', 'accelerating-confidence-qa-modernization-for-wisyncos-digital-ecosystem'],
    relatedProducts: ['qualitywatcher-ai-tools'],
    personas: { primary: 'QA Director', secondary: 'Enterprise CTO / VP Engineering' },
    seo: { title: 'Full-Stack Testing Services | QualityWorks', description: 'Manual, automated, API, security and performance testing delivered as one managed quality practice across your software lifecycle.' },
    contentDepth: 'full', provenance: live('/services/full-stack-testing/'),
  },
  {
    slug: 'web-mobile-application-testing', path: '/services/web-mobile-application-testing/', name: 'Web & Mobile Application Testing', kind: 'service', pathway: 'quality', group: 'Improve Software Quality', icon: 'devices',
    cardSummary: 'Functional, usability, performance and API testing for apps that must work on every device.',
    buyerProblem: 'Apps behave differently across devices, browsers and networks.',
    heroTitle: 'Web & mobile application testing',
    heroLede: 'Make quality work for the evolving needs of products launched on the web and mobile, with testing that covers the devices your customers actually use.',
    primaryCta: contact('Get in touch'),
    capabilities: [
      { title: 'Testing automation', text: 'Automated frameworks integrated into your testing pipeline.' },
      { title: 'Application usability testing', text: 'Evaluate usability to create interfaces that support positive user experiences.' },
      { title: 'Functional testing', text: 'Assurance that your product works as expected, with AI-assisted test case creation.' },
      { title: 'Application performance testing', text: 'Find and resolve bottlenecks so apps scale reliably at peak load.' },
      { title: 'Mobile app API testing', text: 'Validate that APIs behind your app communicate correctly and reliably.' },
    ],
    process: testingApproach,
    relatedCaseStudies: ['mobile-game-development-creating-legacy', 'performance-testing-for-presale-of-star-wars-the-last-jedi'],
    personas: { primary: 'QA Director', secondary: 'Product / Engineering Manager' },
    seo: { title: 'Web & Mobile Application Testing | QualityWorks', description: 'Functional, usability, performance and API testing for web and mobile applications across devices and browsers.' },
    contentDepth: 'full', provenance: live('/services/web-mobile-application-testing/'),
  },
  {
    slug: 'non-functional-testing', path: '/services/non-functional-testing/', name: 'Non-Functional Testing', kind: 'service', pathway: 'quality', group: 'Improve Software Quality', icon: 'gauge',
    cardSummary: 'Accessibility, UX, performance and security testing — the qualities users notice first.',
    buyerProblem: 'The product works, but it is slow, insecure or hard to use for some users.',
    heroTitle: 'Non-functional testing solutions',
    heroLede: 'Flexible testing across accessibility, user experience, performance and security at every stage of the software development lifecycle.',
    primaryCta: contact('Book a consultation'),
    capabilities: [
      { title: 'Accessibility testing', text: 'Evaluations against accessibility standards so your application works for all users, including people with disabilities.' },
      { title: 'User experience (UX) testing', text: 'Assess design, navigation and functionality for an intuitive experience.' },
      { title: 'Performance testing', text: 'Identify and resolve bottlenecks before peak load does.' },
      { title: 'Security testing', text: 'Controlled-environment testing to identify vulnerabilities, complemented by Posture.' },
    ],
    process: testingApproach,
    relatedCaseStudies: ['leading-entertainment-platform-with-site-reliability-engineering', 'performance-testing-for-presale-of-star-wars-the-last-jedi'],
    personas: { primary: 'QA Director', secondary: 'Enterprise CTO / VP Engineering' },
    seo: { title: 'Non-Functional Testing: Performance, Security, Accessibility | QualityWorks', description: 'Accessibility, UX, performance and security testing that protects the qualities your users notice first.' },
    contentDepth: 'full', provenance: live('/services/non-functional-testing/'),
  },
  {
    slug: 'api-cloud-services-testing', path: '/services/api-cloud-services-testing/', name: 'API & Cloud Services Testing', kind: 'service', pathway: 'quality', group: 'Improve Software Quality', icon: 'api',
    cardSummary: 'Automated API and integration tests built into your CI/CD pipeline.',
    buyerProblem: 'Integrations break silently between releases.',
    heroTitle: 'API & cloud services testing',
    heroLede: 'Verify your application’s security, reliability and performance directly by automating and integrating API tests into your delivery pipeline.',
    primaryCta: contact('Book a consultation'),
    capabilities: [
      { title: 'Test automation', text: 'Automated frameworks integrated into your testing pipeline.' },
      { title: 'API testing', text: 'Testing in the CI/CD pipeline so systems cope with change and short timelines.' },
      { title: 'Performance testing', text: 'Find and fix bottlenecks before they reach users.' },
      { title: 'CI/CD integration', text: 'Fully integrated automated API tests supporting the path from continuous delivery to continuous deployment.' },
    ],
    process: testingApproach,
    relatedCaseStudies: ['api-test-automation-for-european-delivery-company', 'fintech-legacy-platform-modernization'],
    claims: ['C18'],
    personas: { primary: 'QA Director', secondary: 'Enterprise CTO / VP Engineering' },
    seo: { title: 'API & Cloud Services Testing | QualityWorks', description: 'Automated API and integration testing built into your CI/CD pipeline to catch broken contracts before release.' },
    contentDepth: 'full', provenance: live('/services/api-cloud-services-testing/'),
  },
  {
    slug: 'ai-test-squad', path: '/services/ai-test-squad/', name: 'Managed AI Test Squad', kind: 'program', pathway: 'quality', group: 'Improve Software Quality', icon: 'squad',
    cardSummary: 'A senior QA engineer orchestrating AI testing agents, delivered as a managed service.',
    buyerProblem: 'You need more testing capacity without growing the team.',
    heroTitle: 'Managed AI Test Squad',
    heroLede: 'Get more testing capacity with expert oversight. This is where human expertise meets AI speed: a senior QA professional guides strategy while AI agents handle execution.',
    primaryCta: { label: 'Schedule your demo', href: 'https://meetings.hubspot.com/skirk/test-squad', external: true, kind: 'primary', handoffNote: 'Opens a HubSpot meeting scheduler' },
    secondaryCta: contact('Ask a question first'),
    challenge: 'Adding testers is slow and costly, and AI testing tools on their own need setup, expertise and someone to interpret the results. The AI Test Squad combines both: testers trained to get the most from multiple AI testing platforms, delivered as one managed service.',
    capabilities: [
      { title: 'Expert QA oversight', text: 'Senior QA professionals guide strategy while AI handles execution, and focus human judgment on the areas where AI needs guidance.' },
      { title: '3.5× testing capacity', text: 'One senior QA engineer manages AI agents to deliver the testing capacity of 3.5 traditional testers: more tests executed, defects found and reports generated in the same time.' },
      { title: 'Broad test coverage', text: 'Functional, regression, UI/UX, security, accessibility, cross-browser and device compatibility, performance and API testing from one squad.' },
      { title: 'Automation frameworks & CI/CD integration', text: 'Ready-to-run automation frameworks connected to your development pipeline, which your team can keep using independently.' },
      { title: 'Executive dashboard & reports', text: 'Defect analysis and quality metrics documentation, so leaders can see where quality stands at any point.' },
      { title: 'One-month trial', text: 'Get the full squad experience for a month. Even if you choose not to continue, you keep everything we build together.' },
    ],
    process: [
      { title: 'Live demo', text: 'See AI test generation in real time, meet your dedicated QA expert and discuss your specific testing needs.' },
      { title: 'Week one', text: 'We set up AI testing for your application and generate your first test suite, with coverage reports, automated test scripts and defect reports in the first week.' },
      { title: 'One-month trial', text: 'The squad builds test suites across functional, API and non-functional scenarios, automation frameworks, CI/CD integration and an executive dashboard. You keep all of it.' },
      { title: 'Continue or bring it in-house', text: 'Keep the managed service, or after a minimum of three months use our knowledge transfer program to train your staff on the same tools and methods.' },
    ],
    considerations: [
      { audience: 'QA directors', text: 'The squad is designed to extend your team, not replace it. Some clients use it to supplement existing QA resources during peak periods; others use it as their primary testing solution.' },
      { audience: 'Where humans stay in the loop', text: 'A QualityWorks QA professional sets the testing strategy, interprets what the AI agents report and applies human judgment where AI needs guidance, before results reach your team.' },
    ],
    relatedCaseStudies: ['ai-powered-test-case-generation-wssc'],
    relatedProducts: ['qualitywatcher-ai-tools'],
    relatedIndustries: ['small-business', 'technology'],
    faqs: [
      { q: 'What is the Managed AI Test Squad?', a: 'A managed approach to software quality assurance that combines human expertise with AI testing tools. Each squad is led by an experienced tester who uses multiple AI testing platforms to deliver the output of 3.5 traditional QA testers, with broader test coverage and faster feedback.', provenance: live('/services/ai-test-squad/', 'Condensed from the live FAQ. The live FAQ says a “mid-career tester” leads each squad while the hero says “senior QA engineer”; confirm the role before launch.', NOV30) },
      { q: 'How is this different from buying AI testing tools?', a: 'Standalone AI testing tools need setup and expertise to use well. The squad includes both the tools and testers trained to use multiple AI platforms, interpret the results accurately and apply human judgment where AI needs guidance.', provenance: live('/services/ai-test-squad/', 'Condensed from the live FAQ.', NOV30) },
      { q: 'Will the AI Test Squad replace my existing QA team?', a: 'No. It is designed to strengthen your testing, not replace your team. Some clients use it to supplement existing QA resources during peak periods; others use it as their primary testing solution.', provenance: live('/services/ai-test-squad/', 'Condensed from the live FAQ.', NOV30) },
      { q: 'Can we bring these capabilities in-house later?', a: 'Yes. After a minimum of three months working with your team, our knowledge transfer program trains your staff to use the same tools and methods, so you can keep the efficiencies if you bring testing in-house.', provenance: live('/services/ai-test-squad/', 'Condensed from the live FAQ.', NOV30) },
    ],
    claims: ['C16'],
    personas: { primary: 'QA Director', secondary: 'SMB Founder / COO' },
    seo: { title: 'Managed AI Test Squad | QualityWorks', description: 'A senior QA engineer orchestrating AI testing agents as a managed service, with a one-month trial where you keep what is built. See it in a live demo.' },
    contentDepth: 'full', provenance: live('/services/ai-test-squad/', 'Page copy structured from the live page on 30 Nov 2026. Kept from the live page: “3.5× testing capacity” (claim C16) and the one-month trial terms. Omitted pending evidence: “80% cost savings”, the “8+ hours vs 4 hours” defect-discovery comparison and “hundreds of test cases”. The Derek Johnson / Ekow Solutions Group testimonial is excluded until it is re-approved. Proposed: the challenge text, the second buyer consideration and the related product/industry links. The live page is linked from the announcement bar but absent from main navigation.', NOV30),
  },
  {
    slug: 'maturity-assessments', path: '/maturity-assessments/', name: 'Maturity Assessments', kind: 'assessment', pathway: 'quality', group: 'Improve Software Quality', icon: 'compass',
    cardSummary: 'Benchmark your QA and delivery maturity and leave with a prioritized roadmap.',
    buyerProblem: 'You know quality needs to improve but not where to start.',
    heroTitle: 'Every visionary needs a roadmap',
    heroLede: 'Get the insight and strategic intelligence you need to lead with innovation. Assess your testing, agile and DevOps maturity with our experts, or start with the free self-assessment tool.',
    primaryCta: contact('Talk to an expert'),
    secondaryCta: { label: 'Try the free assessment tool', href: 'https://qualityworkscg.com/maturity-assessments/#assessment', external: true, kind: 'secondary', handoffNote: 'Opens the existing assessment tool on the live site (not rebuilt in the prototype)' },
    challenge: 'One size does not fit all. Without a clear picture of your team, processes, tools and culture, improvement efforts stall or target the wrong gaps. Our maturity assessments and roadmaps give you the step-by-step approach you need to optimize your business.',
    capabilities: [
      { title: 'Agile test gap analysis & maturity score', text: 'Understand your organization’s strengths and weaknesses in skills, tools, process and culture, and measure your team’s test maturity, scored against similar organizations.' },
      { title: 'Customized QA architecture', text: 'A maintainable, comprehensive and efficient QA strategy, including recommended automated test frameworks, test and agile process improvements, tools and training.' },
      { title: 'Digital transformation assessment', text: 'Measure your team’s agile and cultural maturity and risks, then receive a customized agile architecture of tools, processes and cultural frameworks.' },
      { title: 'DevOps assessment & pipeline architecture', text: 'Measure your DevOps maturity and risks, then receive a DevOps strategy covering infrastructure, automation frameworks, tools, process and cultural improvements.' },
      { title: 'Prioritized roadmap', text: 'A step-by-step, prioritized playbook of testing, agile or DevOps practices, including training, aligned with your organization’s goals and milestones.' },
      { title: 'Free self-assessment tool', text: 'Not ready to talk yet? Start with the free online assessment tool for a first view of where your organization stands.' },
    ],
    process: [
      { title: 'Analyze', text: 'We conduct a maturity assessment of your team, processes, tools and culture to identify opportunities for optimization.' },
      { title: 'Advise', text: 'Using the assessment findings, we create a step-by-step, prioritized playbook to prepare your organization for the next level of agile, QA or DevOps maturity.' },
      { title: 'Thrive', text: 'Our consultants work with you to implement the practices in your roadmap, optimize business outcomes and support cultural transformation.' },
    ],
    considerations: [
      { audience: 'QA directors', text: 'Choose the assessment that fits the question you need answered: Agile Test, Digital Maturity or DevOps. Each ends with a scored gap analysis, a recommended architecture and a prioritized roadmap.' },
      { audience: 'Leaders planning a transformation', text: 'Published examples include a TMMi-based test maturity assessment and improvement roadmap for Sagicor Life Insurance and a two-week on-site DevOps maturity assessment for IEHP.' },
    ],
    relatedCaseStudies: ['building-a-roadmap-to-continuous-improvement', 'insurance-faster-to-market'],
    relatedIndustries: ['healthcare', 'insurance', 'public-sector'],
    faqs: [
      { q: 'What does a maturity assessment cover?', a: 'Your team, processes, tools and culture. Depending on the assessment (Agile Test, Digital Maturity or DevOps), you receive a gap analysis and maturity score, a recommended architecture and a prioritized roadmap aligned with your goals.', provenance: proposed('Summarises live page sections; FAQ is new.') },
      { q: 'How is the free assessment tool different from an expert assessment?', a: 'The free online tool gives you a quick, self-assessed starting point. An expert assessment is conducted by QualityWorks consultants, who review your organization directly and produce a scored gap analysis and a prioritized playbook.', provenance: proposed('New FAQ; confirm how the self-assessment tool is positioned.') },
      { q: 'What happens after the assessment?', a: 'Our consultants can work with you to put the roadmap into practice, including training, process changes and automation, or your team can take the roadmap forward on its own.', provenance: proposed('First half restates the live “Thrive” step; second half is new.') },
    ],
    personas: { primary: 'QA Director', secondary: 'Public-sector technology lead' },
    seo: { title: 'QA & DevOps Maturity Assessments | QualityWorks', description: 'Agile test, digital and DevOps maturity assessments with a scored gap analysis and a prioritized roadmap, or start with the free self-assessment tool.' },
    contentDepth: 'full', provenance: live('/maturity-assessments/', 'Page copy structured from the live page on 30 Nov 2026. Kept from the live page: “scored against similar organizations” (the benchmark basis is not published). The live phone number is left to the contact page. Proposed: the free-tool capability text, buyer considerations and FAQ answers. The live interactive self-assessment ("#assessment") is not rebuilt; it must be preserved or explicitly retired (audit item F-05).', NOV30),
  },
  // ───────────────────────────── BUILD OR MODERNIZE ─────────────────────────────
  // pathway 'build': development, advisory, transformation, the three engagement models, Innovation Tourism.
  {
    slug: 'custom-software-development', path: '/services/custom-software-development/', name: 'Custom Software Development', kind: 'service', pathway: 'build', group: 'Build or Modernize a Digital Product', icon: 'code',
    cardSummary: 'AI-accelerated web and mobile products, from discovery and prototype to launch.',
    buyerProblem: 'You need a product built quickly without accumulating quality debt.',
    heroTitle: 'Build smarter. Deliver faster. Create with confidence.',
    heroLede: 'We take your vision from concept to deployment, using AI-driven development to accelerate delivery while a continuous quality model keeps every iteration tested.',
    primaryCta: contact('Book a consultation'),
    secondaryCta: { label: 'See the Shared Harvest case study', href: '/case-studies/social-enterprise-org/', kind: 'secondary' },
    challenge: 'Speed and quality usually trade off in early product development. Teams either over-invest before validating the idea or release fast and inherit defects they cannot afford to fix.',
    capabilities: [
      { title: 'AI-accelerated development', text: 'AI and automation speed up coding, testing and iteration cycles for a faster time to market.' },
      { title: 'User-driven design & validation', text: 'Test your idea early with real users to confirm product–market fit before heavy investment.' },
      { title: 'End-to-end product development', text: 'Strategy, design, coding and deployment of web and mobile applications that grow with your business.' },
      { title: 'Scalable & secure architecture', text: 'Cloud-native, API-first and designed for growth.' },
    ],
    process: [
      { title: 'Discovery & ideation', text: 'Define business goals, identify key user needs and validate ideas through rapid prototyping.' },
      { title: 'Rapid prototyping', text: 'AI-assisted development to create and test functional prototypes.' },
      { title: 'Build & test continuously', text: 'Frequent iterations with rapid testing and real-time feedback loops.' },
      { title: 'Launch & scale', text: 'Deploy, monitor and evolve the product with your team.' },
    ],
    considerations: [
      { audience: 'SMB founders & COOs', text: 'Start with a validated prototype before committing to a full build. Nearshore delivery from Kingston, Jamaica supports competitive rates.' },
      { audience: 'Mission-driven organizations', text: 'Portfolio includes volunteer management, reentry management and disaster care platforms.' },
    ],
    relatedCaseStudies: ['social-enterprise-org', 'mobile-game-development-creating-legacy', 'transforming-workforce-development-through-modern-technology'],
    relatedIndustries: ['social-impact', 'small-business'],
    faqs: [
      { q: 'Do I need custom software or an off-the-shelf AI agent?', a: 'If the workflow is common (lead follow-up, scheduling, support FAQs) a configured agent from the Agents as a Service marketplace may be enough. If the process is unique to your business or needs a new customer-facing product, custom development is usually the better fit. We will tell you which applies.', provenance: { source: 'proposed-copy', approval: 'pending-approval' } },
      { q: 'How do you use AI in development?', a: 'To accelerate coding, testing and iteration cycles. Every AI-assisted output is reviewed and tested by our engineers before release.', provenance: { source: 'proposed-copy', approval: 'pending-approval', note: 'Second sentence must be confirmed by delivery leadership.' } },
    ],
    personas: { primary: 'SMB Founder / COO', secondary: 'Enterprise CTO / VP Engineering' },
    seo: { title: 'Custom Software Development | QualityWorks', description: 'AI-accelerated custom web and mobile application development with continuous quality built in, from discovery to launch.' },
    contentDepth: 'full', provenance: live('/services/custom-software-development/'),
  },
  {
    slug: 'technology-advisory-partnership', path: '/services/technology-advisory-partnership/', name: 'Tech Advisory / Fractional CTO', kind: 'service', pathway: 'build', group: 'Build or Modernize a Digital Product', icon: 'compass',
    cardSummary: 'Seasoned technology leadership and roadmapping without a full-time hire.',
    buyerProblem: 'Technology decisions are being made without senior technical leadership.',
    heroTitle: 'Make smarter tech decisions. Lead with confidence.',
    heroLede: 'Expert technology advisory and long-term partnership — whether you are building from scratch, scaling fast or modernizing.',
    primaryCta: contact('Book a consultation'),
    capabilities: [
      { title: 'Fractional CTO services', text: 'Seasoned technical leadership without the full-time cost.' },
      { title: 'Product strategy & MVP advisory', text: 'Expert input on launching new digital products with lean, market-validated approaches.' },
      { title: 'AI & automation readiness', text: 'Identify where AI can create real value and how to integrate it securely and ethically.' },
      { title: 'Technology roadmapping', text: 'A clear, agile plan aligning technology initiatives with your mission and growth strategy.' },
    ],
    process: [
      { title: 'Discovery & vision alignment', text: 'Understand your goals, pain points, team structure and outcomes.' },
      { title: 'Technology & opportunity assessment', text: 'Analyze your stack, systems and data flows for gaps and opportunities.' },
      { title: 'Strategic planning & roadmap', text: 'A custom roadmap with quick wins and long-term strategies.' },
      { title: 'Co-execution & ongoing partnership', text: 'Hands-on support, stakeholder alignment and iterative check-ins.' },
    ],
    relatedCaseStudies: ['social-enterprise-org'],
    personas: { primary: 'SMB Founder / COO', secondary: 'Nonprofit / mission-driven leader' },
    seo: { title: 'Technology Advisory & Fractional CTO | QualityWorks', description: 'Fractional CTO services, product strategy, AI readiness and technology roadmapping from QualityWorks.' },
    contentDepth: 'full', provenance: live('/services/technology-advisory-partnership/'),
  },
  {
    slug: 'digital-agile-transformation', path: '/services/digital-agile-transformation/', name: 'Digital & Agile Transformation', kind: 'service', pathway: 'build', group: 'Build or Modernize a Digital Product', icon: 'cycle',
    cardSummary: 'Playbooks, coaching and training to build self-managing, cross-functional teams.',
    buyerProblem: 'Delivery is slow and teams struggle to adopt agile ways of working.',
    heroTitle: 'Supercharge your business transformation',
    heroLede: 'Work smarter. Innovate faster. Scale sustainably. We help organizations build self-managing, cross-functional teams.',
    primaryCta: contact('Connect with a coach'),
    capabilities: [
      { title: 'Customized playbooks', text: 'A roadmap for organizational goals and strategic direction.' },
      { title: 'Agile staff augmentation', text: 'Scrum Masters, Product Owners and Agile Coaches.' },
      { title: 'Immersive training', text: 'Custom training, workshops and simulations for leadership and delivery teams.' },
      { title: 'Targeted coaching', text: 'Tailored to your unique challenges and pain points.' },
    ],
    process: [
      { title: 'Discover', text: 'A detailed assessment of your process and culture to produce a targeted playbook.' },
      { title: 'Approach', text: 'Work alongside pilot teams to demonstrate value through experiments, then plan scaling.' },
      { title: 'Enable', text: 'On-site or virtual coaching and training programs.' },
      { title: 'Repeat', text: 'Repeat the processes learned from pilot teams across the organization.' },
    ],
    relatedCaseStudies: ['building-a-roadmap-to-continuous-improvement', 'financial-best-practices'],
    personas: { primary: 'Enterprise CTO / VP Engineering', secondary: 'Operations leader' },
    seo: { title: 'Digital & Agile Transformation | QualityWorks', description: 'Agile playbooks, coaching and immersive training to help organizations build self-managing, cross-functional delivery teams.' },
    contentDepth: 'full', provenance: live('/services/digital-agile-transformation/', 'Live page states "Up To 96% Of Agile Transformations Fail" without a source — excluded from prototype pending a citation.'),
  },
  {
    slug: 'dedicated-teams', path: '/engagement-models/dedicated-teams/', name: 'Dedicated Teams', kind: 'engagement-model', pathway: 'build', group: 'Build or Modernize a Digital Product', icon: 'team',
    cardSummary: 'A managed, cross-functional QualityWorks team aligned to your roadmap.',
    buyerProblem: 'You need delivery capacity with management included.',
    heroTitle: 'Dedicated teams, better solutions',
    heroLede: 'Commit to quality today and see how a dedicated QualityWorks team can improve your product quality, increase efficiency and save money.',
    primaryCta: contact('Book a consultation'),
    challenge: 'When developers also own testing, attention is split and faults that are not obvious to the people who built the product reach production. A dedicated team gives you experienced professionals with specialized testing knowledge who focus on quality while your developers focus on building.',
    capabilities: [
      { title: 'Improve product quality', text: 'Dedicated testers bring specialized knowledge and skills to find and fix faults that may not be obvious to others, using systematic approaches and current tools for comprehensive coverage.' },
      { title: 'Increase efficiency', text: 'The team focuses exclusively on testing while your developers concentrate on designing and building, which shortens development and testing times.' },
      { title: 'Boost cost savings', text: 'Catching and fixing defects early helps you avoid the expensive, reputation-damaging reality of launching with critical bugs.' },
      { title: 'Niche testing expertise', text: 'Access experienced professionals with specialized skills in specific areas, such as a particular type of testing.' },
      { title: 'Managed by QualityWorks', text: 'Team composition, onboarding and day-to-day delivery management are handled by QualityWorks and aligned to your roadmap.' },
    ],
    process: [
      { title: 'Scope', text: 'We review your product, roadmap and quality goals to define the skills the team needs.' },
      { title: 'Assemble', text: 'We put together a team with the right mix of testing and delivery specialists.' },
      { title: 'Integrate', text: 'The team onboards to your tools, workflows and release cadence and works as an extension of your organization.' },
      { title: 'Deliver & improve', text: 'Regular reviews keep the team aligned with your priorities and adjust its composition as your needs change.' },
    ],
    considerations: [
      { audience: 'Dedicated team or staff augmentation?', text: 'Choose a dedicated team when you want QualityWorks to own a body of testing work end to end. Choose staff augmentation when you want individual specialists to join and work inside your existing team.' },
      { audience: 'Engineering leaders', text: 'A dedicated team lets your developers concentrate on building while testing runs in parallel, so feedback arrives sooner in each cycle.' },
    ],
    relatedCaseStudies: ['mobile-game-development-creating-legacy', 'fintech-legacy-platform-modernization', 'accelerating-confidence-qa-modernization-for-wisyncos-digital-ecosystem'],
    relatedIndustries: ['finance-banking', 'retail'],
    faqs: [
      { q: 'What is a dedicated team?', a: 'A team of QualityWorks professionals who supplement your organization and focus on your product’s quality, providing specialized testing knowledge and additional capacity as you need it.', provenance: proposed('Restates the live page introduction; FAQ is new.') },
      { q: 'How is a dedicated team different from staff augmentation?', a: 'A dedicated team takes on a defined body of work and is managed by QualityWorks. With staff augmentation, individual consultants join your existing team and work under your direction.', provenance: proposed('The live pages describe both models in near-identical words; this distinction must be confirmed.') },
      { q: 'Which skills can a dedicated team include?', a: 'Teams are shaped around your needs and can include testers with niche expertise, test automation engineers and other delivery specialists. Tell us what you are building and we will recommend a composition.', provenance: proposed() },
    ],
    personas: { primary: 'Enterprise CTO / VP Engineering', secondary: 'SMB Founder / COO' },
    seo: { title: 'Dedicated Teams | QualityWorks Engagement Models', description: 'Dedicated QualityWorks testing teams that work as an extension of your organization to improve product quality, increase efficiency and catch costly defects early.' },
    contentDepth: 'full', provenance: live('/engagement-models/dedicated-teams/', 'Page copy structured from the live page on 30 Nov 2026. The live page describes dedicated teams in almost the same words as staff augmentation (“supplement your existing team … on an as-needed basis”); the distinction used here (managed team vs embedded specialists) is proposed and must be confirmed. Proposed: the “Managed by QualityWorks” capability, the delivery steps, buyer considerations and FAQ answers. Related case studies are editorial suggestions; none is tagged as a dedicated-team engagement.', NOV30),
  },
  {
    slug: 'staff-augmentation', path: '/engagement-models/staff-augmentation/', name: 'Staff Augmentation', kind: 'engagement-model', pathway: 'build', group: 'Build or Modernize a Digital Product', icon: 'person-plus',
    cardSummary: 'Skilled QA, development and agile specialists who join your team.',
    buyerProblem: 'You have a plan and a team, but not enough specialist capacity.',
    heroTitle: 'Staff augmentation for better teams',
    heroLede: 'Testing takes a team with the right expertise and experience. Staff augmentation adds skilled QualityWorks professionals to your existing team on an as-needed basis.',
    primaryCta: contact('Book a consultation'),
    challenge: 'Testing is an essential step in software development: it finds the errors and bugs that affect how your product performs. When needs change, the specialized knowledge it requires can be hard to find or develop internally, and full-time hires are slow and carry overhead.',
    capabilities: [
      { title: 'Cost efficiencies', text: 'Pay only for the hours augmented staff work, without the overhead of full-time employees such as benefits, training and office space.' },
      { title: 'Access to niche expertise', text: 'Bring in professionals with extensive testing experience who routinely use current tools and techniques, so your project is thoroughly tested and validated before deployment.' },
      { title: 'Increased productivity', text: 'Specialized QA testers take on time-consuming testing work so your in-house team can focus on its core competencies.' },
      { title: 'Supported, trained consultants', text: 'QualityWorks supports and trains its consultants so they can give your team the best possible support.' },
      { title: 'Flexible duration', text: 'Add support for a specific project or a short period, sized to your project’s timeframe.' },
    ],
    process: [
      { title: 'Define the need', text: 'Tell us the skills, seniority and timeframe your project needs.' },
      { title: 'Match', text: 'We propose consultants whose experience fits your stack and the type of testing involved.' },
      { title: 'Embed', text: 'Consultants join your team, tools and ceremonies and work under your direction.' },
      { title: 'Scale up or down', text: 'Adjust the number of consultants and hours as your project changes.' },
    ],
    considerations: [
      { audience: 'QA directors', text: 'Augmented consultants work inside your process and report to your leads, so you keep control of priorities while adding specialist capacity.' },
      { audience: 'Budget holders', text: 'You pay for the hours worked rather than carrying full-time overhead, which suits short projects and peaks in demand.' },
    ],
    relatedCaseStudies: ['api-test-automation-for-european-delivery-company'],
    relatedIndustries: ['logistics'],
    faqs: [
      { q: 'How is staff augmentation priced?', a: 'You pay only for the hours augmented staff work, with rates starting at $38 per hour. Contact us for a quote based on the skills and timeframe you need.', provenance: proposed('The starting rate ($38 per hour) is quoted from the live page; confirm the current rate before launch. The rest of the answer is new.') },
      { q: 'Which roles can you provide?', a: 'Mainly testing specialists, including professionals with niche expertise in a specific type of testing. Through our Digital & Agile Transformation practice we also provide Scrum Masters, Product Owners and Agile Coaches.', provenance: proposed('Agile roles are listed on the live Digital & Agile Transformation page; confirm the full role list.') },
      { q: 'How is staff augmentation different from a dedicated team?', a: 'With staff augmentation, individual consultants join your existing team and work under your direction. A dedicated team takes on a defined body of work and is managed by QualityWorks.', provenance: proposed('The live pages describe both models in near-identical words; this distinction must be confirmed.') },
    ],
    personas: { primary: 'QA Director', secondary: 'Enterprise CTO / VP Engineering' },
    seo: { title: 'Staff Augmentation | QualityWorks Engagement Models', description: 'Add skilled QualityWorks testing consultants to your team as needed: niche expertise, pay only for the hours worked and no full-time overhead.' },
    contentDepth: 'full', provenance: live('/engagement-models/staff-augmentation/', 'Page copy structured from the live page on 30 Nov 2026. Kept from the live page: rates “starting at $38/hours” (shown in the pricing FAQ) — confirm the current rate before launch. Proposed: the delivery steps, buyer considerations and FAQ answers.', NOV30),
  },
  {
    slug: 'consulting-training', path: '/engagement-models/consulting-training/', name: 'Consulting & Training', kind: 'engagement-model', pathway: 'build', group: 'Build or Modernize a Digital Product', icon: 'learn',
    cardSummary: 'Upskill your teams in testing, automation and agile delivery.',
    buyerProblem: 'Your team needs new skills, not more people.',
    heroTitle: 'Upskill your teams',
    heroLede: 'Create a culture of collaboration and continuous improvement, and enable fast, iterative development, with the expert consulting and training teams at QualityWorks.',
    primaryCta: contact('Book a consultation'),
    challenge: 'New tools and practices only pay off when people know how to use them. Training sets your teams and employees up to achieve their highest potential, and consulting defines the processes they work within.',
    capabilities: [
      { title: 'Process architecture', text: 'Our consultants assess, strategize and collaborate with your team to define and document the process architecture for successful DevOps execution and continuous improvement.' },
      { title: 'Agile coaching', text: 'On-site or virtual coaching and training programs so your enterprise and delivery teams keep advancing and improving your agile strategies.' },
      { title: 'Individual & team coaching', text: 'Our agile experts provide team training or one-to-one coaching to upskill and empower your employees.' },
      { title: 'Workshops & simulations', text: 'Custom training, workshops and simulations that prepare your leadership and delivery teams.' },
      { title: 'Test automation & QA training', text: 'Hands-on training in test automation and test case management, so your testers can write, run and maintain automated tests.' },
    ],
    process: [
      { title: 'Assess', text: 'Understand your team’s current skills, processes and goals.' },
      { title: 'Strategize', text: 'Define and document the process architecture and the training plan your teams need.' },
      { title: 'Train & coach', text: 'Deliver on-site or virtual training, workshops, simulations and coaching for leadership and delivery teams.' },
      { title: 'Sustain', text: 'Follow-up coaching keeps new practices in place and supports continuous improvement.' },
    ],
    considerations: [
      { audience: 'QA directors', text: 'Training can be paired with delivery. At JMMB Group, QualityWorks trained the bank’s QA staff while building the automation framework they would go on to maintain.' },
      { audience: 'Operations leaders', text: 'Coaching is available for enterprise leadership as well as delivery teams, so new ways of working are supported at every level.' },
    ],
    relatedCaseStudies: ['jmmb-group-leverages-automation-best-practices', 'increasing-regression-test-coverage-by-15x', 'insurance-faster-to-market'],
    relatedIndustries: ['finance-banking', 'insurance', 'social-impact'],
    faqs: [
      { q: 'Do you deliver training on-site or virtually?', a: 'Both. Coaching and training programs can be delivered on-site or virtually, for whole teams or as one-to-one coaching.', provenance: proposed('Restates live page wording; FAQ is new.') },
      { q: 'Which topics do you cover?', a: 'Agile practices and coaching, DevOps process architecture and continuous improvement, and testing skills such as test automation and test case management. Programs are customized to your teams.', provenance: proposed('Testing topics are based on published case studies (JMMB Group, Children’s Miracle Network Hospitals).') },
      { q: 'Is training tailored to our organization?', a: 'Yes. We design custom training, workshops and simulations around your leadership and delivery teams rather than running a fixed curriculum.', provenance: proposed() },
    ],
    personas: { primary: 'QA Director', secondary: 'Operations leader' },
    seo: { title: 'Consulting & Training | QualityWorks Engagement Models', description: 'Agile coaching, DevOps process architecture and custom training, workshops and simulations that upskill your leadership and delivery teams, on-site or virtually.' },
    contentDepth: 'full', provenance: live('/engagement-models/consulting-training/', 'Page copy structured from the live page on 30 Nov 2026. The live “Boost Cost-Savings” tile repeats the Dedicated Teams copy (with typos) and is omitted. Proposed: the test automation and QA training capability (based on published case studies), the challenge text, delivery steps, buyer considerations and FAQ answers.', NOV30),
  },
  {
    slug: 'innovation-tourism', path: '/innovation-tourism/', name: 'Innovation Tourism', kind: 'program', pathway: 'build', group: 'Build or Modernize a Digital Product', icon: 'spark',
    cardSummary: 'Five days in Jamaica with a QualityWorks team, turning your idea into a working web or mobile solution.',
    buyerProblem: 'You have an idea and want to explore it with experienced builders.',
    heroTitle: 'Discover Innovation Tourism with QualityWorks',
    heroLede: 'Innovation Tourism combines the best of a getaway with focused, collaborative product development. Visionary leaders and their teams join us at a villa in Jamaica to turn an idea into a working solution in five days.',
    primaryCta: contact('Contact us for more'),
    challenge: 'Big ideas rarely survive the daily grind of meetings and competing priorities. Innovation Tourism takes you out of it: in a serene, beautiful setting where the mind can relax, visionaries and technical experts work side by side and creativity can flourish.',
    capabilities: [
      { title: 'Five days from vision to solution', text: 'In five days, a dedicated QualityWorks team works with you to create an innovative solution, typically a web or mobile application, so your idea is ready to share when you return home.' },
      { title: 'Expert, cross-functional team', text: 'Developers, testers, UI/UX designers, business analysts and a project manager who are passionate about turning visions into tangible solutions.' },
      { title: 'An inspiring setting', text: 'A villa in Jamaica, where natural beauty, culture and a peaceful atmosphere foster creativity and collaboration.' },
      { title: 'All-inclusive development', text: 'From concept to delivery, we handle every aspect of the development process.' },
      { title: 'Package details', text: 'Packages start at $15,000 and cover all aspects of the development process. Travel and accommodation are additional and tailored to your preferences.' },
    ],
    process: [
      { title: 'Get in touch', text: 'Tell us about your idea and your team so we can plan the week around it.' },
      { title: 'Arrive & ideate', text: 'Meet the QualityWorks team at the villa and shape the idea into a clear plan for the solution.' },
      { title: 'Build & test', text: 'Developers, testers, designers and analysts build and test the solution with you through the week.' },
      { title: 'Return home ready', text: 'Leave with your solution, typically a web or mobile application, ready to share.' },
    ],
    considerations: [
      { audience: 'Founders & innovation leads', text: 'The format suits a well-defined idea that can become a web or mobile application in a focused week. Larger products can continue afterwards through custom software development.' },
      { audience: 'Planning your trip', text: 'Travel and accommodation costs are separate from the development package and depend on your preferences. Contact us to discuss timing and logistics.' },
    ],
    relatedCaseStudies: ['mobile-game-development-creating-legacy', 'social-enterprise-org'],
    faqs: [
      { q: 'What is Innovation Tourism?', a: 'A program that combines a getaway with collaborative product development. You and your team work with a QualityWorks team at a villa in Jamaica to turn an idea into a working solution in five days.', provenance: proposed('Summarises the live page; FAQ is new.') },
      { q: 'What will we have at the end of the week?', a: 'Typically a web or mobile application, built and tested with the team during the week, so your idea is ready to share when you return home.', provenance: proposed('Restates the live “5 Days to Transform Your Vision into Reality” section.') },
      { q: 'How much does it cost?', a: 'Packages start at $15,000 and cover all aspects of the development process. Travel and accommodation are additional and tailored to your preferences.', provenance: proposed('Price quoted from the live “Package Details” section; confirm the current price before launch.') },
      { q: 'Who is on the QualityWorks team?', a: 'Developers, testers, UI/UX designers, business analysts and a project manager.', provenance: proposed('Team roles as listed on the live page.') },
    ],
    personas: { primary: 'SMB Founder / COO', secondary: 'Enterprise innovation lead' },
    seo: { title: 'Innovation Tourism | QualityWorks', description: 'Work with a QualityWorks team at a villa in Jamaica and turn your idea into a working web or mobile solution in five days, with development handled end to end.' },
    contentDepth: 'full', provenance: live('/innovation-tourism/', 'Page copy structured from the live page on 30 Nov 2026. Kept from the live page: the five-day format, the villa in Jamaica, the team roles and the package price “starting at $15,000” with travel and accommodation extra — confirm the current price before launch. Omitted: “achieve in five days what might take months elsewhere” (unsupported comparison) and the heading “Our Test Automation Approach”, which appears to be a template leftover. The live page publishes no dates, group sizes or eligibility rules, so none are stated. Proposed: the delivery steps, buyer considerations and FAQ wording.', NOV30),
  },
  // ───────────────────────────── AI ─────────────────────────────
  // pathway 'ai': AI & agentic solutions, Data Quality and AI Governance (the live AI Governance page
  // is not in the live navigation). The four testing pages after it belong to pathway 'quality'.
  {
    slug: 'ai-service', path: '/services/ai-service/', name: 'AI & Agentic Business Solutions', kind: 'service', pathway: 'ai', group: 'Deploy, Integrate, or Govern AI', icon: 'agent',
    cardSummary: 'Custom AI agents, process automation and generative AI strategy, designed around your workflows.',
    buyerProblem: 'You want AI to reduce cost and bottlenecks, but need it to work reliably in your business.',
    heroTitle: 'Transformative AI & agentic business solutions',
    heroLede: 'We design and deploy intelligent AI agents and custom AI solutions that advance how your organization operates — reducing costs, eliminating bottlenecks and unlocking new capabilities.',
    primaryCta: contact('Get in touch'),
    secondaryCta: { label: 'Compare with Agents as a Service', href: '/products/agents-as-a-service/', kind: 'secondary' },
    challenge: 'Many AI pilots stall between demo and production: data is not ready, outputs are not evaluated, and nobody owns the agent once it is live.',
    capabilities: [
      { title: 'Custom AI agent design & deployment', text: 'Agents designed around your specific processes, systems and governance needs.' },
      { title: 'Business process automation with AI', text: 'Automate repetitive, rules-heavy work so your team can focus on judgment.' },
      { title: 'Generative AI integration & strategy', text: 'Identify where generative AI creates value and integrate it with your systems.' },
      { title: 'Technology advisory — CTO as a Service', text: 'Senior guidance on AI readiness, architecture and vendor choices.' },
      { title: 'Data quality, governance & ethics', text: 'Make sure the data behind your AI is accurate, governed and used responsibly.' },
    ],
    process: [
      { title: 'Assess', text: 'Identify processes and data where AI can create measurable value.' },
      { title: 'Structure', text: 'Design the agent, data flows, guardrails and human review points.' },
      { title: 'Enable', text: 'Integrate with your tools and train the people who will work alongside it.' },
      { title: 'Automate', text: 'Deploy, monitor and evaluate outputs in production, using frameworks such as PRISM™.' },
    ],
    considerations: [
      { audience: 'Custom solution vs. marketplace agent', text: 'Agents as a Service offers pre-defined agents for common business functions with published packages. AI & Agentic Business Solutions is custom consulting for processes that are specific to your organization.' },
      { audience: 'Operations & marketing leaders', text: 'We start from the workflow, not the model: what the team does today, where time is lost, and where a human must stay in control.' },
    ],
    relatedProducts: ['agents-as-a-service', 'prism'],
    relatedCaseStudies: ['ai-powered-test-case-generation-wssc'],
    relatedIndustries: ['small-business', 'public-sector'],
    faqs: [
      { q: 'What is the difference between Agents as a Service and AI & Agentic Business Solutions?', a: 'Agents as a Service is a marketplace of pre-built, named AI agents for common business functions, purchased and configured on a separate platform. AI & Agentic Business Solutions is a consulting engagement where QualityWorks designs and deploys AI around processes unique to your organization.', provenance: { source: 'proposed-copy', approval: 'pending-approval', note: 'Positioning must be confirmed by the AaaS product owner.' } },
      { q: 'How do you evaluate whether an AI agent is producing good outputs?', a: 'QualityWorks developed PRISM™, a 10-dimension framework that grades AI-generated outputs in production on an A+–F scale.', provenance: { source: 'live-site-copy', approval: 'published-live', sourceUrl: 'https://qualityworkscg.com/' } },
    ],
    claims: ['C17'],
    personas: { primary: 'SMB Founder / COO', secondary: 'Marketing / Operations leader' },
    seo: { title: 'AI & Agentic Business Solutions | QualityWorks', description: 'Custom AI agent design, AI process automation and generative AI strategy from QualityWorks, with output quality evaluated in production.' },
    contentDepth: 'full', provenance: live('/services/ai-service/', 'Live meta description is copied from the Data Quality page ("Our consultants evaluate the quality of your data…") — audit item S-04.'),
  },
  {
    slug: 'data-quality', path: '/services/data-quality/', name: 'Data Quality', kind: 'service', pathway: 'ai', group: 'Deploy, Integrate, or Govern AI', icon: 'data',
    cardSummary: 'Accurate, consistent, complete data for decisions and AI.',
    buyerProblem: 'Decisions and AI models are only as good as the data behind them.',
    heroTitle: 'Quality data to make actionable decisions',
    heroLede: 'To make data-driven decisions, organizations must first trust their data. We evaluate accuracy, consistency, validity, completeness, timeliness and uniqueness.',
    primaryCta: contact('Book a consultation'),
    capabilities: [
      { title: 'Enhance customer experience', text: 'Monitor and evaluate data sources so customer-facing information stays accurate and current.' },
      { title: 'Protect customer data', text: 'Proactive, customized steps to safeguard customers’ personal information.' },
      { title: 'Boost your cybersecurity posture', text: 'Posture gives small and mid-size suppliers an affordable way to improve cyber hygiene.' },
      { title: 'Complete, consistent and valid', text: 'Sanity-check measures and hardened data inputs for confident decisions.' },
    ],
    process: testingApproach,
    personas: { primary: 'Operations / data leader', secondary: 'Enterprise CTO' },
    seo: { title: 'Data Quality Services | QualityWorks', description: 'Data quality assessment across accuracy, consistency, validity, completeness, timeliness and uniqueness for confident decisions and AI.' },
    contentDepth: 'full', provenance: live('/services/data-quality/', 'Live page embeds a demo video (Data-Management-Demo-Video.mp4) — keep and caption during migration.'),
  },
  {
    slug: 'ai-governance', path: '/services/ai-governance/', name: 'AI Governance', kind: 'service', pathway: 'ai', group: 'Deploy, Integrate, or Govern AI', icon: 'shield',
    cardSummary: 'Standards, compliance testing, risk management and ongoing oversight for AI systems.',
    buyerProblem: 'AI is being adopted faster than it is being governed.',
    heroTitle: 'AI governance at QualityWorks',
    heroLede: 'Quality assurance plays a pivotal role in AI governance: making sure AI systems are developed, deployed and maintained in line with ethical standards, regulatory requirements and your organization’s policies.',
    primaryCta: contact('Talk to an expert'),
    challenge: 'AI moves fast and industry needs keep changing. Emerging compliance standards such as the EU AI Act place heavy weight on testing, and AI systems can pose risks ranging from technical failures to ethical breaches. Quality assurance reduces that risk to your company and the community when you introduce new technology.',
    capabilities: [
      { title: 'Standards & best practices', text: 'Define and implement standards for AI development and deployment, including criteria for data quality, model transparency, fairness and security, based on guidance such as the NIST AI Risk Management Framework.' },
      { title: 'Regulatory compliance', text: 'Test AI systems for compliance with local and international regulations, including privacy laws, accessibility standards and industry-specific rules.' },
      { title: 'Data quality evaluation & monitoring', text: 'Monitor the performance and behavior of AI systems after deployment through regular audits and evaluations, with mechanisms to detect and correct deviations from expected behavior.' },
      { title: 'Ethical assurance', text: 'Ethical audits that review not just what a system does but how it does it, so AI does not inadvertently harm users or perpetuate bias.' },
      { title: 'AI risk management', text: 'Identify risks at each stage of the AI lifecycle and mitigate them with stress testing, scenario analysis and sensitivity testing. The Posture platform adds an AI risk management framework based on NIST guidance.' },
      { title: 'Transparency & stakeholder engagement', text: 'Document development processes, decision criteria and performance metrics for accountability, and bring in feedback from users and other stakeholders through user testing.' },
    ],
    process: [
      { title: 'Assess', text: 'Review your AI systems, data and obligations to identify risks across the AI lifecycle.' },
      { title: 'Define', text: 'Set the standards, criteria and documentation your AI systems must meet, aligned with frameworks such as the NIST AI Risk Management Framework.' },
      { title: 'Test', text: 'Evaluate data quality, compliance, fairness and system behavior under stress and changing conditions.' },
      { title: 'Monitor', text: 'Audit and evaluate systems after deployment, and detect and correct deviations from expected behavior.' },
    ],
    considerations: [
      { audience: 'Technology and risk leaders', text: 'Governance is not only about setting rules. Plan for oversight after deployment, with documentation that gives stakeholders a clear basis for accountability.' },
      { audience: 'Public-sector and regulated organizations', text: 'Requirements differ by jurisdiction and industry. Testing is mapped to the regulations and policies that apply to you rather than to a generic checklist.' },
    ],
    relatedProducts: ['prism', 'posture'],
    relatedIndustries: ['public-sector', 'finance-banking', 'healthcare'],
    faqs: [
      { q: 'What role does quality assurance play in AI governance?', a: 'QA embeds quality, safety and ethical considerations into how AI is developed and operated. It checks that AI systems meet their technical specifications and also adhere to legal standards and broader societal values.', provenance: proposed('Restates the live page summary; FAQ is new.') },
      { q: 'Which frameworks do you work with?', a: 'Our best practices are based on regulatory readiness and risk management guidance such as the NIST AI Risk Management Framework, and take account of regulations such as the EU AI Act where they apply to your organization.', provenance: proposed('Frameworks named on the live page; wording is new.') },
      { q: 'Does AI governance stop at launch?', a: 'No. AI systems need ongoing oversight. Regular audits and performance evaluations after deployment check that systems continue to operate as intended and within ethical and legal boundaries.', provenance: proposed('Restates the live “continuous monitoring” section.') },
      { q: 'How does AI governance relate to PRISM™?', a: 'PRISM™ is a QualityWorks framework for evaluating AI-generated outputs in production. AI governance covers the wider picture: standards, compliance, risk, monitoring and accountability across the AI lifecycle.', provenance: proposed('Positioning must be confirmed by the PRISM product owner.') },
    ],
    personas: { primary: 'Enterprise CTO', secondary: 'Public-sector technology lead' },
    seo: { title: 'AI Governance | QualityWorks', description: 'AI governance through quality assurance: standards, regulatory compliance testing, ethical audits, risk management and monitoring for AI systems, aligned with NIST guidance.' },
    contentDepth: 'full', provenance: live('/services/ai-governance/', 'Page copy structured from the live page on 30 Nov 2026. Omitted from the live page: “20 plus years of experience” (conflicts with the 2010 founding date, claim C01), the count of US states with AI legislation and the reference to the AI Bill of Rights (dated third-party policy references that need a current source). Posture is named because the live “Risk Management platform” link points to postured.io. Proposed: the delivery steps, buyer considerations and FAQ answers. Orphan page: in sitemap, not in navigation.', NOV30),
  },
  // ── Testing pages present in the live sitemap but not in the main navigation. Kept at their legacy
  // URLs and linked from Non-Functional Testing. Pathway 'quality' (they sit after the AI section only
  // because they were added last; file order does not affect routing).
  {
    slug: 'performance-testing', path: '/services/performance-testing/', name: 'Performance Testing', kind: 'service', pathway: 'quality', group: 'Improve Software Quality', icon: 'gauge',
    cardSummary: 'Load, stress and continuous performance testing that finds bottlenecks before your users do.',
    buyerProblem: 'Applications slow down or fail when traffic peaks.',
    heroTitle: 'Performance testing solutions',
    heroLede: 'Confidently deliver resilient, high-performing applications. Our performance testing engineers find and resolve bottlenecks so your applications scale reliably and securely to peak loads.',
    primaryCta: contact('Book a consultation'),
    secondaryCta: { label: 'Read the presale case study', href: '/case-studies/performance-testing-for-presale-of-star-wars-the-last-jedi/', kind: 'secondary' },
    challenge: 'Performance problems tend to appear at the worst moment: a launch, a sale or a mission-critical event. Without capacity benchmarks and a known breaking point, teams discover bottlenecks at the same time as their users.',
    capabilities: [
      { title: 'Load testing', text: 'We simulate load through automated API calls or the front end to create capacity benchmarks and show how your system behaves at the peak number of concurrent users.' },
      { title: 'Stress testing', text: 'Learn your system’s breaking points to prevent overloads and failures during mission-critical events.' },
      { title: 'Performance test environment & strategy', text: 'A three-phase continuous performance testing strategy that establishes the right test environment to monitor the health and stability of your key APIs.' },
      { title: 'Bottleneck analysis', text: 'Find the bottlenecks that slow users down and resolve them before peak traffic arrives.' },
      { title: 'Optimization roadmap', text: 'A roadmap of measures to improve system speed, stability and scalability, implemented with your team.' },
      { title: 'Performance tooling', text: 'Tools such as JMeter and BlazeMeter, selected to fit your stack and integrated with your delivery pipeline.' },
    ],
    process: [
      { title: 'Assess', text: 'Assess your application’s current performance and develop baseline metrics.' },
      { title: 'Design', text: 'Design the performance testing strategy, develop the test suite and configure environments.' },
      { title: 'Execute & evaluate', text: 'Run the performance tests and evaluate the results.' },
      { title: 'Optimize', text: 'Create a roadmap and implement measures for optimizing system performance.' },
    ],
    considerations: [
      { audience: 'Engineering leaders', text: 'Test before the peak, not during it. Benchmarks from load tests give you a capacity figure to plan launches and campaigns against.' },
      { audience: 'QA directors', text: 'Performance tests can run continuously against your key APIs, so slowdowns are caught between releases alongside functional defects.' },
    ],
    relatedCaseStudies: ['performance-testing-for-presale-of-star-wars-the-last-jedi', 'leading-entertainment-platform-with-site-reliability-engineering'],
    relatedIndustries: ['media-entertainment'],
    faqs: [
      { q: 'What is the difference between load testing and stress testing?', a: 'Load testing simulates expected peak traffic to set capacity benchmarks and show how your system behaves under it. Stress testing pushes beyond that to find the breaking point, so you can prevent failures during critical events.', provenance: proposed('Based on live page definitions; FAQ is new.') },
      { q: 'Can you test through our APIs as well as the user interface?', a: 'Yes. We simulate load through automated API calls or through the front end, depending on what best reflects real use of your system.', provenance: proposed('Restates live page wording; FAQ is new.') },
      { q: 'When should we start performance testing?', a: 'Before a major launch, sale or traffic event, and ideally as a continuous practice. A continuous performance testing strategy monitors the health and stability of your key APIs between releases.', provenance: proposed() },
    ],
    personas: { primary: 'QA Director', secondary: 'Enterprise CTO' },
    seo: { title: 'Performance Testing | QualityWorks', description: 'Load testing, stress testing and a continuous performance testing strategy to find bottlenecks and prove your applications scale to peak load.' },
    contentDepth: 'full', provenance: live('/services/performance-testing/', 'Page copy structured from the live page on 30 Nov 2026. Omitted: the live “Our Experience” counters (they render as 0% and their measurement is not published), the “last 10 years” statement and the client testimonials (need re-approval). JMeter and BlazeMeter are named on the live Test Automation page. Proposed: the challenge text, the bottleneck analysis, optimization roadmap and tooling wording, buyer considerations and FAQ answers. Orphan page: in sitemap, not in navigation.', NOV30),
  },
  {
    slug: 'security-testing', path: '/services/security-testing/', name: 'Security Testing', kind: 'service', pathway: 'quality', group: 'Improve Software Quality', icon: 'shield',
    cardSummary: 'Controlled-environment security testing to find and fix vulnerabilities, plus cyber risk management with Posture.',
    buyerProblem: 'Attackers may find your vulnerabilities before your team does.',
    heroTitle: 'Responsive and flexible security testing',
    heroLede: 'Make quality work in a changing landscape of cyber attacks and rising risk from hackers intending harm.',
    primaryCta: contact('Book a consultation'),
    challenge: 'Cyber attacks keep changing, and a vulnerability nobody has tested for is a risk to your customers, your data and your reputation. Security testing evaluates your IT infrastructure in a controlled environment before someone with bad intentions does.',
    capabilities: [
      { title: 'Controlled-environment security evaluation', text: 'Our consultants evaluate the security of your IT infrastructure by safely attacking it in a controlled environment to identify and exploit vulnerabilities.' },
      { title: 'Penetration testing', text: 'Controlled attempts to break into your application and infrastructure, so vulnerabilities are found and fixed before they can be exploited.' },
      { title: 'Cyber risk management with Posture', text: 'Posture gives small and mid-size suppliers an affordable way to improve their cybersecurity hygiene and verifiably meet their buyers’ security requirements.' },
      { title: 'Stress testing', text: 'Learn your system’s breaking points to prevent overloads and failures during mission-critical events.' },
      { title: 'Security in your test strategy', text: 'Security checks built into your test plans and roadmap, with continuous feedback loops to keep improving system security.' },
    ],
    process: testingApproach,
    considerations: [
      { audience: 'Suppliers facing security requirements', text: 'If customers ask you to demonstrate your security posture, Posture helps you improve cyber hygiene and verifiably meet their requirements.' },
      { audience: 'QA directors', text: 'Testing is delivered by ISTQB-certified test engineers working within a structured agile methodology, alongside the rest of your quality practice.' },
    ],
    relatedProducts: ['posture'],
    relatedIndustries: ['finance-banking', 'healthcare'],
    faqs: [
      { q: 'What does security testing from QualityWorks include?', a: 'Controlled-environment testing that safely attacks your IT infrastructure to identify and exploit vulnerabilities, penetration testing, stress testing, and cyber risk management through the Posture platform.', provenance: proposed('Summarises live page sections; FAQ is new.') },
      { q: 'What is Posture?', a: 'A cyber risk management platform that gives small and mid-size suppliers an affordable way to improve their cybersecurity hygiene and verifiably meet their buyers’ security requirements.', provenance: proposed('Restates the live page description of Posture.') },
      { q: 'Is testing done against our live systems?', a: 'Security testing is carried out in a controlled environment so vulnerabilities can be found and exploited safely. We agree the scope and environment with you before testing starts.', provenance: proposed('Second sentence is new and must be confirmed by delivery leadership.') },
    ],
    claims: ['C18'],
    personas: { primary: 'QA Director', secondary: 'Enterprise CTO' },
    seo: { title: 'Security Testing | QualityWorks', description: 'Security and penetration testing in a controlled environment to find vulnerabilities before attackers do, plus cyber risk management through Posture.' },
    contentDepth: 'full', provenance: live('/services/security-testing/', 'Page copy structured from the live page on 30 Nov 2026. The live “Penetration Testing” tile repeats manual-testing copy, so its text here is proposed. ISTQB-certified test engineers are stated on the live page (claim C18). Omitted: the live counters (they render as 0% and their measurement is not published). Proposed: the challenge text, the penetration testing and “security in your test strategy” wording, buyer considerations and FAQ answers. Orphan page: in sitemap, not in navigation.', NOV30),
  },
  {
    slug: 'accessibility', path: '/services/accessibility/', name: 'Accessibility Testing', kind: 'service', pathway: 'quality', group: 'Improve Software Quality', icon: 'access',
    cardSummary: 'Accessibility testing and audits against WCAG, so your digital products work for every user.',
    buyerProblem: 'Some users cannot use your product, which limits your reach and adds legal risk.',
    heroTitle: 'Accessibility solutions',
    heroLede: 'To keep your clients and users engaged, your products need to meet their needs, including accessibility. Making your offerings accessible for all is not an option; it is a vital necessity.',
    primaryCta: contact('Book a consultation'),
    challenge: 'Modern users expect your offerings to work every time, in a way that feels logical and intuitive for everyone. When a product falls short of accessibility guidelines, you lose users, limit your market and increase your exposure to risk.',
    capabilities: [
      { title: 'Accessibility testing', text: 'Assurance that your product works for all potential users, so you can serve existing clients, expand your market to new clients and minimize your risk exposure.' },
      { title: 'Accessibility audits', text: 'Audits and tests planned around the different accessible personas who use your product, so your application is inclusive and your organization is protected from liability.' },
      { title: 'WCAG-based evaluation', text: 'Testing against modern guidelines such as the Web Content Accessibility Guidelines (WCAG) to help make accessibility a reality across your products.' },
      { title: 'Accessibility in your test strategy', text: 'Accessibility checks built into your test approach, with your team trained to keep them in place release after release.' },
    ],
    process: testingApproach,
    considerations: [
      { audience: 'Product and digital leaders', text: 'Accessibility improves the experience for every user, can lift satisfaction and conversion, and opens your product to clients you could not reach before.' },
      { audience: 'QA directors', text: 'Testing is delivered by ISTQB-certified testers, and accessibility checks can become part of your existing test strategy rather than a one-off review.' },
    ],
    relatedCaseStudies: ['address-quality-gaps'],
    relatedIndustries: ['healthcare', 'public-sector'],
    faqs: [
      { q: 'Which accessibility standards do you test against?', a: 'We follow modern guidelines such as the Web Content Accessibility Guidelines (WCAG), and plan audits and tests around the different accessible personas who use your product.', provenance: proposed('Restates live page wording; FAQ is new.') },
      { q: 'What is the difference between accessibility testing and an accessibility audit?', a: 'Testing checks that your product works for all potential users as you build and release it. An audit is a structured review of an existing product that identifies where it falls short and what to fix.', provenance: proposed() },
      { q: 'Why invest in accessibility?', a: 'An accessible product serves existing clients better, opens your market to new clients and reduces your exposure to liability.', provenance: proposed('Restates live page wording; FAQ is new.') },
    ],
    claims: ['C18'],
    personas: { primary: 'QA Director', secondary: 'Enterprise CTO' },
    seo: { title: 'Accessibility Testing | QualityWorks', description: 'Accessibility testing and audits against WCAG, planned around accessible personas, so your web and mobile products work for every user and reduce liability risk.' },
    contentDepth: 'full', provenance: live('/services/accessibility/', 'Page copy structured from the live page on 30 Nov 2026. ISTQB-certified testers are stated on the live page (claim C18). Omitted: the live counters (they render as 0%), client testimonials (need re-approval) and event teasers. Proposed: the challenge text, the “accessibility in your test strategy” capability, buyer considerations and FAQ answers. Orphan page: in sitemap, not in navigation.', NOV30),
  },
  {
    slug: 'user-experience-testing', path: '/services/user-experience-testing/', name: 'User Experience Testing', kind: 'service', pathway: 'quality', group: 'Improve Software Quality', icon: 'devices',
    cardSummary: 'Visual regression, UI/UX, beta and focus group testing for products that feel intuitive.',
    buyerProblem: 'Users find the product confusing or inconsistent, and do not come back.',
    heroTitle: 'User experience solutions',
    heroLede: 'Your clients demand intuitive navigation and operation through every part of their experience. We test how your application looks, feels and flows so users keep coming back.',
    primaryCta: contact('Book a consultation'),
    challenge: 'First impressions last. How people feel while using your application decides whether they come back or recommend you. Users expect your product to work every time in a way that feels logical and intuitive, on every browser and device.',
    capabilities: [
      { title: 'Visual regression testing', text: 'Compare your UI before and after changes, across browsers and devices, with advanced and open-source tools to catch unintended visual changes and protect your brand identity.' },
      { title: 'UI/UX testing', text: 'Take a good application and make it great by optimizing the experience so it is complete, targeted and leaves your users happy.' },
      { title: 'Beta testing', text: 'Get direct feedback from customers before full release and reduce launch risk.' },
      { title: 'Focus group testing', text: 'We help identify your target users and apply best practices in gathering and analyzing data from focus groups.' },
      { title: 'UX consulting & training', text: 'Customized consulting, one-to-one or for teams, so your in-house staff can build user experience considerations and testing into their daily work.' },
    ],
    process: testingApproach,
    considerations: [
      { audience: 'Product managers', text: 'Combine methods: visual regression catches unintended changes on every release, while beta and focus group testing show how real users react.' },
      { audience: 'Design and QA teams', text: 'Your staff can be trained to include user experience considerations and testing in their daily work, so UX quality does not depend on an outside team.' },
    ],
    relatedCaseStudies: ['telecom-automation', 'social-enterprise-org', 'transforming-workforce-development-through-modern-technology'],
    relatedIndustries: ['media-entertainment', 'technology'],
    faqs: [
      { q: 'What is visual regression testing?', a: 'It compares your user interface before and after a change, across browsers and devices, to catch unintended visual differences. We use both advanced commercial and open-source tools.', provenance: proposed('Restates live page wording; FAQ is new.') },
      { q: 'When should we use beta or focus group testing?', a: 'Use focus groups when you need structured feedback from potential users while shaping the product. Use beta testing to get direct feedback from customers on a near-final product and reduce launch risk.', provenance: proposed() },
      { q: 'Can you train our team in UX testing?', a: 'Yes. We offer customized consulting and training, one-to-one or for teams, so your staff can include user experience considerations and testing in their daily work.', provenance: proposed('Restates live page wording; FAQ is new.') },
    ],
    personas: { primary: 'QA Director', secondary: 'Enterprise CTO' },
    seo: { title: 'User Experience Testing | QualityWorks', description: 'User experience testing: visual regression, UI/UX, beta and focus group testing, plus UX training, so your application looks, feels and flows the way users expect.' },
    contentDepth: 'full', provenance: live('/services/user-experience-testing/', 'Page copy structured from the live page on 30 Nov 2026. Omitted: the live counters (they render as 0%) and client testimonials (need re-approval). Proposed: the challenge text, buyer considerations and FAQ answers. Orphan page: in sitemap, not in navigation.', NOV30),
  },
];

/** Find a service record by slug; undefined when not found. */
export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
/** All records in one buyer pathway, in file order. */
export const servicesByPathway = (p: Service['pathway']) => services.filter((s) => s.pathway === p);

/**
 * The three homepage buyer pathways (also on /services/): id (a Pathway), display index, label,
 * title, one-line text, and the landing page + CTA text for each. The first pathway's title was
 * renamed in review round 1 and awaits confirmation (see its inline note).
 */
export const pathways = [
  {
    id: 'quality' as const, index: '01', label: 'Software quality', title: 'AI-powered testing', // review round 1 (doc 11, A3): pathway renamed — Janique to confirm the new service name
    text: 'Release with confidence. AI-augmented testing, regression automation and managed QA that catches defects earlier.',
    href: '/services/full-stack-testing/', cta: 'Explore testing services',
  },
  {
    id: 'build' as const, index: '02', label: 'Custom software', title: 'Rapid web & mobile apps, powered by AI',
    text: 'Big vision, fast delivery. Custom web and mobile products built with AI acceleration and continuous quality.',
    href: '/services/custom-software-development/', cta: 'Explore development',
  },
  {
    id: 'ai' as const, index: '03', label: 'AI & agents', title: 'Transformative AI & agentic business solutions',
    text: 'Intelligent agents and custom AI that reduce cost, remove bottlenecks and unlock new capabilities.',
    href: '/services/ai-service/', cta: 'Explore AI solutions',
  },
];
