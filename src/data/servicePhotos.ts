/**
 * SERVICE PHOTOS: the people photo for each service, engagement-model, assessment and program page.
 *
 * WHAT: slug -> peopleImagery id. Each id is used as that page's header photo (ServiceTemplate) and as the
 *   photo at the top of the same service's card on the Solutions overview (/services/), so a card always shows
 *   the page it opens. Ids must exist in src/data/peopleImagery.ts.
 * WHY one module: Janique (30 Nov 2026) asked for photos on the Solutions overview cards; sharing the map keeps
 *   the card and the page header in step.
 */
export const servicePhotoBySlug: Record<string, string> = {
  'test-automation': 'px-5439409', 'full-stack-testing': 'px-5439391', 'web-mobile-application-testing': 'px-5439432',
  'non-functional-testing': 'px-5668870', 'api-cloud-services-testing': 'px-5668852', 'ai-test-squad': 'px-5439394',
  'maturity-assessments': 'ai-boardroom-leader', 'performance-testing': 'px-5668790', 'security-testing': 'px-5668843',
  'accessibility': 'px-5668879', 'user-experience-testing': 'px-5439406', 'custom-software-development': 'work-team',
  'technology-advisory-partnership': 'px-7841444', 'digital-agile-transformation': 'px-5439397', 'dedicated-teams': 'px-5439474',
  'staff-augmentation': 'px-5439373', 'consulting-training': 'px-8761513', 'innovation-tourism': 'px-8761552',
  'ai-service': 'px-5439438', 'data-quality': 'px-5668796', 'ai-governance': 'px-7841452',
};

/**
 * Overview-card photos (1 Dec 2026): a separate photo for each service's card on /services/, so the card no longer
 * repeats the page's own header photo. All 17 supplied on 1 Dec 2026 (docs/20); a service without an entry falls back
 * to its header photo.
 */
export const serviceCardPhotoBySlug: Record<string, string> = {
  'test-automation': 'card-test-automation',
  'full-stack-testing': 'card-full-stack-testing',
  'web-mobile-application-testing': 'card-web-mobile-application-testing',
  'non-functional-testing': 'card-non-functional-testing',
  'api-cloud-services-testing': 'card-api-cloud-services-testing',
  'ai-test-squad': 'card-ai-test-squad',
  'maturity-assessments': 'card-maturity-assessments',
  'custom-software-development': 'card-custom-software-development',
  'technology-advisory-partnership': 'card-technology-advisory-partnership',
  'digital-agile-transformation': 'card-digital-agile-transformation',
  'dedicated-teams': 'card-dedicated-teams',
  'staff-augmentation': 'card-staff-augmentation',
  'consulting-training': 'card-consulting-training',
  'innovation-tourism': 'card-innovation-tourism',
  'ai-service': 'card-ai-service',
  'data-quality': 'card-data-quality',
  'ai-governance': 'card-ai-governance',
};
