/**
 * FEATURED WORK — the homepage work carousel (components/WorkCarousel.astro).
 *
 * WHY (Stacy Kirk, 2 Dec 2026 walkthrough 0:54 to 5:15):
 *   - "I don't want to put the company's names, but I do want to put the technology that we created": each card
 *     shows the INDUSTRY below the visual and a short overlay naming the SOLUTION. No client names or logos.
 *   - More than three projects; the carousel shows the previous and next ones.
 *   - "The only one I don't want to put on there is Legacy Land Project" (legal): never add it here.
 *   - "Maybe we can put disaster case management ... we can create a fake version of it": anonymised, with an
 *     ILLUSTRATIVE mock only (never the client's screenshots, branding or data).
 *   - Remove the details panel; "if someone clicked on the picture, it could open the case study ... Let's try to
 *     pop out ... with the real one": ONE card (a real, already-public case study) opens a pop-out preview with
 *     a link to the full story. Roll it out to the other cards only after Stacy has seen it.
 *
 * HONESTY
 *   - Every project is real work already published by QualityWorks (sourceNote), except that the disaster case
 *     management client is not named anywhere.
 *   - Every SCREEN is an illustrative mock (AppScreen) with invented sample values; the card says so.
 *   - Pop-out text restates the public case study (caseStudies.ts) without the client's name.
 */
import type { ScreenSpec } from './portfolio';

export interface FeaturedWork {
  slug: string;
  /** Shown under the visual. */
  industry: string;
  /** Short overlay naming the technology or solution built. */
  solution: string;
  accent: string;
  screen: ScreenSpec;
  sourceNote: string;
  /** Public case study slug: the card opens the pop-out preview (prototype: one card only). */
  popout?: { caseStudy: string; summary: string; built: string[] };
  /** Review note shown in review builds only. */
  review?: string;
}

export const featuredWork: FeaturedWork[] = [
  {
    slug: 'volunteer-matching', industry: 'Social impact', solution: 'Volunteer matching platform', accent: '#2CAF81',
    sourceNote: 'Public case study /case-studies/social-enterprise-org/ ("Speed Meets Purpose: Scaling Volunteer Matching").',
    popout: {
      caseStudy: 'social-enterprise-org',
      summary: 'A purpose-driven social enterprise needed one platform for two very different users: skilled volunteers and the mission-based organisations they serve. We worked with their team from the earliest stages to define the user experience, then designed and built it.',
      built: ['User personas, journey maps and clickable prototypes', 'Role-based access for volunteers and organisations', 'Mobile-ready, payment-integrated platform'],
    },
    screen: { app: 'Matching', nav: ['Projects', 'Matches', 'Volunteers', 'Payments', 'Settings'], kpis: [{ l: 'Open projects', v: '24' }, { l: 'New matches', v: '9', d: '+3' }, { l: 'Hours pledged', v: '312' }], chart: 'bars', series: [30, 44, 38, 52, 61, 58, 70, 76], chartLabel: 'Matches per week (sample)',
      rows: [['Grant writing support', 'Nonprofit · Remote', 'Matched'], ['Website refresh', 'Community org', 'Reviewing'], ['Data clean-up', 'Food bank', 'Open']],
      phone: { title: 'Projects for you', hero: '3 matches', heroSub: 'Based on your skills', items: [['Grant writing', '6 hrs'], ['Web design', '10 hrs'], ['Bookkeeping', '4 hrs']], cta: 'Apply now' } },
  },
  {
    slug: 'disaster-case-management', industry: 'Disaster recovery', solution: 'Disaster case management platform', accent: '#D9822B',
    sourceNote: 'QualityWorks build (Stacy Kirk, 2 Dec 2026). Client not named; screen is a fictional illustration only.',
    review: 'Anonymised example. The screen is an invented mock, not the client’s product. Needs Stacy’s sign-off on the wording.',
    screen: { app: 'Casework', nav: ['Cases', 'Households', 'Referrals', 'Funds', 'Reports'], kpis: [{ l: 'Open cases', v: '148' }, { l: 'Referrals sent', v: '37', d: '+12' }, { l: 'Avg. days open', v: '11' }], chart: 'line', series: [20, 34, 48, 61, 58, 52, 47, 41, 36, 30], chartLabel: 'Open cases, last 10 weeks (sample)',
      rows: [['Household 0412', 'Housing repair', 'Assigned'], ['Household 0398', 'Rental assistance', 'Approved'], ['Household 0377', 'Case review', 'Pending']],
      phone: { title: 'Field visit', hero: 'Case 0412', heroSub: 'Needs assessment', items: [['Documents', '4 of 6'], ['Next step', 'Referral'], ['Caseworker', 'Assigned']], cta: 'Update case' } },
  },
  {
    slug: 'workforce-training', industry: 'Industrial workforce training', solution: 'Interactive 3D training platform', accent: '#289DAD',
    sourceNote: 'Public case study /case-studies/transforming-workforce-development-through-modern-technology/.',
    screen: { app: 'Training', nav: ['Modules', '3D models', 'Inspections', 'Teams', 'Reports'], kpis: [{ l: 'Modules live', v: '18' }, { l: 'Completions', v: '426', d: '+9%' }, { l: 'Active learners', v: '120' }], chart: 'bars', series: [40, 52, 47, 63, 70, 66, 78, 84], chartLabel: 'Module completions (sample)',
      rows: [['Brake assembly', '3D walkthrough', 'Published'], ['Door inspection', 'Checklist', 'Published'], ['HVAC service', 'Work instruction', 'Draft']],
      phone: { title: 'Today’s inspection', hero: 'Car 2214', heroSub: 'Door system', items: [['Steps', '12'], ['Photos', '3 required'], ['Sign-off', 'Supervisor']], cta: 'Start inspection' } },
  },
  {
    slug: 'educational-app', industry: 'Education', solution: 'Android educational app', accent: '#7A5CC2',
    sourceNote: 'Published client testimonial (live homepage): "took our Android educational app idea and made it a reality".',
    screen: { app: 'Lessons', nav: ['Lessons', 'Progress', 'Mentors', 'Rewards', 'Settings'], kpis: [{ l: 'Lessons', v: '32' }, { l: 'Completed', v: '21' }, { l: 'Streak', v: '6 days' }], chart: 'line', series: [10, 18, 26, 31, 40, 46, 55, 61, 68, 74], chartLabel: 'Lessons completed (sample)',
      rows: [['Goal setting', 'Lesson 4', 'Done'], ['Study habits', 'Lesson 5', 'In progress'], ['Career paths', 'Lesson 6', 'Locked']],
      phone: { title: 'Keep going', hero: 'Lesson 5', heroSub: 'Study habits', items: [['Video', '4 min'], ['Quiz', '5 questions'], ['Badge', 'Next up']], cta: 'Continue' } },
  },
  {
    slug: 'leadership-game', industry: 'Finance & banking', solution: 'Leadership mobile game', accent: '#2C6BB3',
    sourceNote: 'Public case study /case-studies/mobile-game-development-creating-legacy/ (2019 game, not the Legacy Land Project).',
    review: 'This is the 2019 leadership game from the published case study, not the Legacy Land Project. Confirm Stacy is happy to show it.',
    screen: { app: 'Leadership', nav: ['Play', 'Avatar', 'Challenges', 'Rewards', 'Leaderboard'], kpis: [{ l: 'Level', v: '7' }, { l: 'Challenges', v: '14 of 20' }, { l: 'Badges', v: '9' }], chart: 'bars', series: [22, 35, 41, 50, 46, 58, 64, 72], chartLabel: 'Weekly challenges (sample)',
      rows: [['Team decision', 'Mini-game', 'Complete'], ['Budget builder', 'Challenge', 'Unlocked'], ['Speak up', 'Scenario', 'Locked']],
      phone: { title: 'Your avatar', hero: 'Level 7', heroSub: 'Emerging leader', items: [['XP', '1,240'], ['Streak', '4 days'], ['Next badge', 'Mentor']], cta: 'Play' } },
  },
];
