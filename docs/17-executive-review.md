---
title: "17 · Executive review (Stacy Kirk, 24 Nov 2026)"
summary: "Section-by-section implementation of the CEO's homepage review: buyer imagery, three service pillars, QualityWatcher, testimonials, client logos, results, custom development portfolio, IntelliBus-style cards, scenes and the spec-sheet stats. What is finished, what is a visual prototype, and which assets are outstanding."
---

# Executive review — implementation record (24–25 Nov 2026)

**Source:** CEO Stacy Kirk's marketing review of the prototype (24 Nov 2026), relayed with transcript quotes by the project lead, plus the lead's follow-up direction on 25 Nov 2026. **Nothing was deployed to production.** Everything below is in the review prototype only.

**Standing direction for all imagery (25 Nov 2026):** every person shown should look like a QualityWorks **buyer**: mature, corporate, well-dressed decision-makers. Senior white male executives first, then Black businesswomen in their 40s and up, and mature Black businessmen. No young developers or students. The Careers page keeps its existing photos, because its audience is job seekers.

## 1. Homepage, in review order

| # | Section | Stacy's direction | What changed | Status |
|---|---|---|---|---|
| 1 | Hero | Keep "Engineered for Excellence" and the scroll intro; replace the people; say testing + development up front | Kept the Samsung-style scroll intro and tagline. New senior business-leader photo. "AI-powered testing + Custom software development" shown as the positioning line. A single primary **Contact us** CTA. At the end of the zoom-out, the three service cards straddle the hero's bottom edge (half over the hero, half over the next section). | Finished (stock photo) |
| 2 | Quality you can measure | "I like that section" | Same four figures and claim IDs, still counting up and replaying when you scroll back. Restyled as a spec sheet (one panel, hairline columns, large numerals, thin rules) after the follow-up feedback that the icon tiles felt generated. | Finished; figures C02–C04 still need verification |
| 3 | Why QualityWorks | Pictures too small; one person's face; a Black buyer | A full-height **scene**: a portrait of a senior Black businesswoman fills the left half and fades into the page, with the copy centred beside it. The whole composition fits one 1440 × 900 screen. | Finished (stock photo) |
| 4 | Three services | All visible at once; less wordy; people; testing + development emphasised | Three adjacent photo pillars. Testing and development are wider and badged "Core service"; AI & Agents is narrower. Each pillar has **Learn more** plus a contact action. The scroll-driven device story was removed. | Finished |
| 4b | Featured work (new) | A click-through to the custom development portfolio | A three-project 3D carousel preview with "View project" deep links (`?project=`) to the full portfolio. | Visual prototype (sample projects) |
| 5 | Products & innovation | QualityWatcher, the Navy challenge, agentic AI; PRISM may be replaced; no "C+" | QualityWatcher showcase on a dark band: logo, "AI testing agents. Your rules.", four agent tabs (Capture, Generation, Execution, Analytics) and a window recreating the interfaces published on qualitywatcher.ai. The Navy AIAT First Prize card uses the published photo (claim C10). PRISM is reduced to a small "coming soon" link, and the C+ sample card is removed. | Interface recreated from the product site; swap for real screenshots or a recording |
| 6 | What our clients say | Old people and old titles; real faces; an animation of different people | A large portrait with an overlapping frosted quote panel, cross-fades, progress dots, prev/next and auto-advance. All four entries are **placeholders** (stock portraits, sample wording), labelled on screen and treated as release blockers. Recognition badges sit underneath. | Visual prototype; needs approved client quotes and photos |
| 7 | Where we work | Remove; LA/Kingston doesn't help | Section removed from the homepage. The contact page keeps the addresses. | Finished |
| 8 | Who we help | Industry + logos, "boom, boom, look at all of these" | An organic logo cluster (18 organisations). Bubbles drift, and grow on hover, focus or tap to show the name and industry. Logos already published in the live site's client strip, plus clients named in published case studies (as name marks). | Finished; logo-use approval and the Canva sales-deck logo sheet are outstanding |
| 9 | Results | Biggest US names: Truist, WSSC, Comcast/AT&T | Three large photo cards: **BB&T / SunTrust (now Truist)** (Legacy leadership game), **WSSC Water** (AI test case generation) and **US telecom & media company** (telecom automation). | Naming needs approval (see §4) |
| 10 | Insights | Only if it helps AEO | Removed from the homepage. A three-card blog strip adds no answer-engine value; the AEO value is in the articles themselves and their FAQ/Article schema. The blog and resource hub stay in the navigation. | Finished |
| 11 | Speaking & events | "Take that whole thing out" | Removed from the homepage. The events pages still exist. AC-HOME-3 (the events fallback) is retired. | Finished |
| 12 | Final CTA | "That's fine"; more contact options everywhere | Kept, with the primary button now reading **Contact us**. Contact actions now also appear in the hero, every pillar, the Why section, featured work, the QualityWatcher section and the service-page considerations. | Finished |

## 2. Custom development portfolio

On `/services/custom-software-development/#portfolio`, directly under the hero:

- A cinematic 3D carousel: the centre project is large and its neighbours are angled away. It works with arrows, dots, keyboard, swipe and clicks.
- A detail panel for each project: industry tag, platforms, challenge, what we built, technology chips, outcomes, a testimonial, and **Start a project** / case-study actions.
- Five **fictional sample projects** (banking, healthcare, logistics, public sector, learning). Each screen is rendered in HTML/CSS with fake data, and every record is labelled "Sample project · fictional" (`src/data/portfolio.ts`).
- Links to the three published custom development case studies.
- To replace a sample: set `sample: false`, add the approved client name, outcomes (with claim IDs), testimonial and real screenshots. Stacy estimates about 10 past projects where clients may allow screens to be shown.

## 3. Design system changes (follow-up feedback, 25 Nov 2026)

- **Cards** follow the user's IntelliBus Hack 2026 project (`client/src/index.css`): near-opaque white cards with a soft brand tint in the top-left corner, a short accent bar, a tinted icon tile, a white rim and a soft shadow. White inset panels sit over photos, inside dark gradient banners. The page background is a light grey-mint, and the drifting colour blobs are gone (`src/styles/glass.css`).
- **Scenes:** image + text sections are built as viewport-sized compositions. The photo fills one half at full height and fades into the section colour, and the copy is centred beside it (`.scene` in `src/styles/surfaces.css`). Used on the homepage Why section and on every service page's "What to know before you start".
- **Readability:** base text 18px (was 17), small text 16px (was 15), captions 14px (was 13). The header glass is darker for contrast.
- **Stats:** spec-sheet layout with no pictograms (`src/components/StatBlock.astro`).

## 4. Secondary pages (Part 7 of the brief)

| Page | Change | Status |
|---|---|---|
| Company (About) | Values were already graphical (numbered tiles around a values orbit). Header and story photos replaced with mature corporate imagery. | Finished |
| AI-powered testing (every Improve Software Quality service page) | New **Measurable outcomes** spec sheet (C05 4 days to 45 min, C06 ~500 h/week, C07 10x faster test creation) with **Talk to a testing expert** / **See case studies**. A **Technology behind our testing** band shows QualityWatcher's agents and the Navy prize. The considerations section is a full-height scene with a contact button. | Finished |
| Custom development | Full portfolio directly under the hero, with links to published case studies. | Visual prototype (sample projects) |
| QualityWatcher | New **The platform today: agentic AI test automation** band right after the hero (four agents, recreated interfaces, Navy prize, link to qualitywatcher.ai). The older AI tools remain below as the free test-creation tools; their sign-in / 404 status notes are unchanged. | Finished; confirm with the product owner which older features to retire |
| Agents as a Service | **Human oversight** moved up to directly after the hero as a people-first scene: a businesswoman at work, an "agent draft waiting for approval" panel, the three oversight facts and **Talk to us about agents**. The catalog, workflow and steps sections are unchanged. | Finished |
| Contact | Already distinct sections (hero, four contact cards, "what happens next" + form). New mature header photo. | Finished |
| Blog and Resource Hub | Already categorised: the blog filters Articles / News; the Resource Hub filters Articles, News & awards, Whitepapers and Events, with type labels on every card. All content is preserved and reachable from the Resources menu; none is on the homepage. | Finished (no change needed) |
| Navigation | Mega-menu and mobile drawer group headings are now proper section headings (bold display type, accent bar, dividers). The desktop panel is solid white. | Finished |

## 5. Content integrity and open items

- **Photography:** all people photos are Unsplash/Pexels stock (free commercial licences), recorded in `src/data/peopleImagery.ts`. They are not staff or clients. Commissioned photography of real QualityWorks people and clients is the preferred replacement.
- **Testimonials:** placeholders only. QualityWorks needs to ask current clients for an approved quote and photo (Stacy: "we're gonna have to figure out who we can ask").
- **Truist naming:** the published case study names the BB&T / SunTrust Leadership Institute. BB&T and SunTrust merged to form Truist in 2019. Confirm the client is happy to be presented as Truist.
- **Comcast / AT&T:** both logos are in the live site's client strip. The telecom automation case study's client is deliberately unnamed, and we did not attribute it to either company. If it is one of them and they approve, rename the card.
- **Logo cluster industries:** Equinox and Dunmor are shown as "Industry to confirm".
- **QualityWatcher:** the window recreates interface panels from qualitywatcher.ai with sample data. The "4–5x productivity" figure on that site is not repeated, because it has no claim record.
- **Navy AIAT:** shown as First Prize (claim C10) with the published photo. The prize detail is unchanged from the news post.

## 6. Review comments from Janique (25 Nov 2026), applied 26 Nov 2026

| Comment | Change |
|---|---|
| Hero: "not sure about this one" | New hero photo: a senior executive in a suit and tie (`exec-leader`). |
| Hero: logo + "Consulting Group" text looks off; just use the logo | The text is removed and the logo shown larger. |
| Why QualityWorks: find another Black person who looks like an exec | New portrait: a Black businesswoman in a dark suit (`px-5668766`). |
| Service pillars: make the cards the same width | All three pillars are now equal width. |
| QualityWatcher: use the white logo | A white version is generated from the current logo (`public/qw/qw-logo-white.png`). Swap in the official white file when Janique sends it. |
| QualityWatcher: the photo behind needs to move right so we can see it, or use a graphic | The photo sits further right and the product window covers only its lower-left corner. The QualityWatcher page and the testing service pages use a graphic background instead of a photo (`photo={false}`). |
| QualityWatcher: make the buttons the same width | Done. The buttons are the same width and height. |
| AaaS hero / closing CTA, Finance hero: buttons have different heights | `.btn-row--equal` buttons now stretch to the same height site-wide. |
| Finance & banking: considerations section looks blank | Fixed a layout bug: a "same height" rule stretched the icon badges to the card height, which pushed the text out of view. |
| Public sector: find a human for the hero | Added a photo of a senior executive; Small business and Media & entertainment headers got photos too. |
| "Let's avoid using the same pic over and over" (custom development, dedicated teams) | Every service page now has its own hero photo **and** its own considerations photo. The main pages each have their own header and closing-band photo. Detail pages' closing band has no photo, so no photo repeats from page to page. The only reuse is deliberate: industry overview cards preview their own industry page's header. |
| "All these pages seem to be the same" (testing services) | Sibling service pages now alternate hero colour (teal, mint or green) and capabilities layout (interactive explorer or bento), on top of their unique photos. |
| Events: "Stacy wanted to remove events on a whole" | Events & Speaking is removed from the menu, the Resource Hub (band, filter, cards), the blog and the design-system page. The event pages are no longer built, and `/events/` and `/events/*` redirect (301) to `/resources/`. The event data file is kept, unused, so nothing is lost. |
| Positive feedback (featured work, testimonials, client logos, the QualityWatcher agent tabs and animation) | Kept as is. |

### Photo plan for the AI-generated set (pending supervisor approval)

Each photo slot on the site is a separate entry in `src/data/peopleImagery.ts`, and each is used once. To replace the stock set with AI-generated photos, generate one image per id, keeping the criteria agreed so far:

- mature, corporate, well-dressed decision-makers;
- senior white male executives first, then Black businesswomen in their 40s and up, and mature Black businessmen;
- modern offices, natural light, no young developers or students.

Save each image under the same id (`public/people/<id>-800.webp` / `-1600.webp`). Then change `licence` and `sourceUrl` to record that the image is AI-generated. Testimonial portraits (`t-1`…`t-4`) stay labelled as placeholders until real client photos are approved.

## 7. Comments of 27 and 30 Nov 2026 and the project lead's brief of 30 Nov, applied 30 Nov 2026

| Comment / request | Change |
|---|---|
| Homepage closing band: "make this similar to the hero section, less prominent with the teal" (Janique, 30 Nov); QualityWatcher page header and footer band: "teal gradient being super prominent" (27 Nov); project lead: the exact hero gradient on every page | One shared treatment, `.photo-scene` in `src/styles/surfaces.css`: full-bleed photo, a subtle dark gradient behind the copy and a faint teal tint from the left edge that stops where the text column starts. Used by every PageHero with a photo or a teal/green tone, every CtaBand, and the case-study hero. White text, white primary and outline secondary buttons, as on the homepage hero. |
| "Top part is still a bit hard to read" (27 Nov) and "fix the switcher on the hero" (project lead) | Hero service switcher redesigned: numbered tabs (01-03) across the full width of a near-solid dark card, each with a progress line that fills while the card auto-advances (`.is-ticking` from `src/lib/motion.ts`). |
| JMMB and Wisynco logos hard to see (30 Nov); "use the actual full-colour logos" (project lead) | Full-colour logos from jmmb.com and wisynco.com; the grey filter is removed from every logo. Sagicor, IEHP and Legacy.com now use the logos published on the live About page (IEHP in colour; the Sagicor and Legacy.com files there are grey, so full-colour files are still wanted). |
| Legacy.com needs more padding (27 Nov) | Superseded: it is now a logo, not a name bubble; small name bubbles also got more inner padding. |
| "Improve Software Quality" should match the height of the other menu headings (30 Nov) | In wide mega panels every group heading reserves two lines with its text on the bottom line, so the rules under the headings line up. |
| Clicking a top-level menu item should open its overview; hovering opens the panel (project lead) | Each top-level label is now a link to its overview page; hovering the item (or using the chevron button beside it, for keyboard and touch) opens the mega panel. |
| AI photo set (project lead) | All 69 people-photo slots use the supplied set (see doc 18). |
| Fill out every page (project lead) | The 11 summary service records, Careers, Engagement models, the legal pages, About (team, data protection, communities) and the case-study bullet lists are filled from the live site; see the commit history for details. PRISM's dimension list, scoring method, sample report and whitepaper, and the leadership profiles, are still not published anywhere, so they stay as review-only decision placeholders. |

Comment threads on the review artifact are not activated for Claude, so they remain open until a reviewer resolves them.

## 8. Comments of 30 Nov 2026 (second batch), applied the same day

Solutions overview (glass pathway cards, quick guide as photo + problem cards, a photo on every service card, agent diagram removed), Products (QualityWatcher AI flagship window, four glass product cards, audience chooser instead of the table), Industries (organization types as wide photo cards on mint), Resources (white hero note, glass overview cards, auto-scrolling blog strip, no separate whitepapers), About (single story photo with facts row, glass value cards with no numbers, orbit or hover growth, CEO section on white, leadership placeholder removed). Mobile and windowed views: the homepage hero now uses the dark scene at every width, and every remaining full-width teal or green section, plus the solid teal and green cards on Careers, Contact and QualityWatcher, use the hero palette or the homepage glass card (`.band-dark` and `.glass-card` in `src/styles/surfaces.css`).

## 9. Stacy Kirk's walkthrough of 2 December 2026 (applied 3 Dec 2026, not deployed)

Source: Zoom transcript of 2 Dec 2026, 15:02 (machine-generated, not speaker-labelled). Timestamps are approximate. Screenshots for every changed section, desktop and mobile, are in `docs/review-2026-12-02/`.

### 9.1 Stacy's requests and what changed

| # | Walkthrough | Change in the prototype |
|---|---|---|
| 1 | Opening copy (0:15 to 0:52), hero photo (12:09 to 13:00) | Hero eyebrow "Quality-driven software solutions"; lede defines quality as customer value, great user experiences and the outcomes the business needs, and says we start with the outcome, not with writing code. Tagline, palette, switcher and layout kept. New photo: Pexels 12903148 (Mizuno K, Pexels licence): a casually dressed man of ambiguous ethnicity and a Black woman working at a laptop, placed on the right and fading into the dark base. The people are stock models, not staff or clients. |
| 2 | Work carousel (0:54 to 5:15) | New `WorkCarousel` + `featuredWork.ts`: five projects (more than three), previous and next visible, industry under each visual, solution overlay, no client names or logos, details panel removed. Legacy Land Project excluded. Disaster case management shown anonymised with an invented mock. One card (volunteer matching, public case study `social-enterprise-org`) is visibly clickable and opens a pop-out preview with "Read the full case study". Other cards wait for Stacy's approval of the pop-out. The full portfolio on the custom development page is unchanged. |
| 3 | Products & Innovation (5:20 to 7:43) | QualityWatcher stays the lead. New Agents as a Service feature section under it. The small AaaS / PRISM / All products row is removed from the homepage only; PRISM stays everywhere else. Posture (the product label in `products.ts`, nav label "Cyber Risk Management (Posture)") is removed from the /products/ cards and chooser. |
| 4 | Testimonials (7:45 to 8:35) | Same portrait-and-quote carousel, now with real quotes only (`homeTestimonials.ts`). No stock face is paired with a real name: monogram tiles until each person supplies a photo. Gaps are listed on each slide in review builds and block a release. Ron Hickey's slot is a review-only gap card (quote not found). |
| 5 | Badges and Navy award (8:38 to 9:28) | Badges are a full-width strip between testimonials and clients, at about twice the old size. New Navy callout high on the page (after the stats) with a star: "First prize in the U.S. Navy AI Augmented Testing Challenge". No "AIAT". The field size is shown in review builds only (see 9.3). |
| 6 | Who we help (9:34 to 11:44) | Two options, both with the same 18 distinct published logos, best-known first, nothing added or repeated: B, a full-width scrolling strip (default, since Stacy liked the scroll); A, a tight 6 x 3 logo wall across the full width. A review-only switch (or `?logos=a`) toggles them. |
| 7 | Closing Instagram discussion (13:05 onward) | Left out of the website work. |

### 9.2 Debra-Kaye's walkthrough notes (not requests from Stacy)

- **QualityWatcher image (5:21 to 5:39, "this picture needs to be fixed").** The 4:4.6 crop cut off the presenter's head and the product window covered the presenter. Now the full 4:5 photo shows, and the window sits lower left over the table, covering no faces.
- **Results to CTA (11:50, "This is just results. I need to move to the CTA").** Checked: Results sits directly above the closing CTA band with normal section spacing (`desktop-11-results-to-cta.webp`). Nothing was moved. Tell us if you meant a different order or spacing.

### 9.3 Content and approvals still needed

1. **Ron Hickey.** Verbatim quote from the Instagram post, role and company as Ron wants them shown, a portrait of Ron and written permission. Not found in the website, Drive or a public web search.
2. **"Dr. Nanefua".** Most likely NanaEfua Afoh-Manin, CEO, Shared Harvest. That is the spelling on the public video testimonial (Vocal Video, 14 Mar 2023), and an excerpt is now in the carousel. Confirm this is the person Stacy meant and whether "Dr." should be shown (the source does not show it). Also needed: current role, a portrait and permission.
3. **Dr. Bettye Walker, Mark (Dunmor) and Brendan Flannery (Fandango).** Re-approval for the new site, current roles (Stacy: some quotes are old), Mark's surname and portraits. "CEO" for Dr. Walker is as published on our live site; aman.org describes Dr. Walker as the developer and director of the founding research project.
4. **Navy wording.** Confirm the callout wording. "Selected from 39 submitted proposals" comes only from our own 27 Apr 2026 announcement. It shows in review builds only until it is checked against a Navy or Palmetto Tech Bridge source. Stacy's "over 38 others" matches that count, but it is not independently verified.
5. **Client list.** The updated list from Norda/accounting (Debra-Kaye to request), plus logo-use approval for the new site and full-colour Sagicor and Legacy.com logos. A normalised logo set would also even out sizes in Option A.
6. **Canva reference.** Stacy's Canva client layout was not available, so Option A is our own dense layout. Please share the Canva link for a closer match.
7. **Stacy's choice of logo option** (A or B).
8. **Featured work sign-off.** Wording for the anonymised disaster case management card. Also confirm the 2019 "Legacy" leadership game (published case study) is fine to show, since it is not the Legacy Land Project. Both are release blockers until confirmed.
9. **Pop-out.** Stacy's approval of the pop-out preview before it is rolled out to every card (the other cards need a public case study or approved copy).
10. **Posture elsewhere.** The navigation and footer ("Cyber Risk Management (Posture)") and the Security Testing, Data Quality and AI Governance service copy still mention Posture. Confirm before removing.
11. **Hero photo.** Confirm the Pexels licence is acceptable for the homepage hero, or supply a preferred licensed or generated image.

## 10. Corrections of 4 December 2026 (applied the same day, not deployed)

Feedback from the project lead after reviewing the section 9 preview.

| # | Correction | What changed |
|---|---|---|
| 1 | Hero picture and gradient | The 2 Dec hero used a Pexels stock photo, not the live site's hero. The homepage now uses the live site's own hero photo (`background-home-hero.jpg`, the two colleagues at a monitor), stored as `hero-live` in `peopleImagery.ts`. The original full-bleed layout and the original teal gradient are restored exactly. The eyebrow and lede copy from 2 Dec are kept. The Pexels `hero-pair` files remain in `public/people/` but are unused. |
| 2 | Navy prize position | The Navy callout under the stats is removed. The prize now heads the badges section, above the Clutch badges, as a glass panel: the full, uncropped photo of Stacy receiving the prize, with a break-down styled after the capability statement's Navy strip (cream, gold border, medal mark, uppercase title). Facts: $75,000 first prize; run by PEO MLB with Palmetto Tech Bridge; presented at the Eastern Defense Summit, Charleston, South Carolina; judges cited the requirements-to-test-cases automation. All are from our 27 Apr 2026 announcement (claim C10). No "AIAT" and no "contract awarded". The 39-proposals count stays review-only. The small Navy pill in the badge row is removed. |
| 3 | Agents as a Service visual | The orbit graphic is removed. The section now shows a browser window with a capture of the prototype's /products/agents-as-a-service/ page (`public/media/aaas-page-preview.webp`). It scrolls on hover (desktop) or drifts slowly (touch screens), and the whole window opens the page. Recapture the image whenever that page changes. |
| 4 | Who we help | The scrolling strip is kept. The logo-wall option and the review switch are removed from the homepage (`ClientLogos` still supports `variant="grid"`). |
| 5 | Mobile navigation | In the mobile menu each section name is now a link to its overview page (for example "Solutions" goes straight to /services/), and a separate chevron opens the list of links, matching the desktop rule. The generic "All ..." overview links inside the drawer are no longer needed and were removed. |

### 10.1 Still open from section 9.3

- Item 7 (logo option) is settled: the scrolling strip.
- Item 11 (hero photo licence) changes: confirm the live-site hero photo's licence covers the new site. Its source is not recorded in our files.
- Item 4 (Navy wording) now covers the panel's break-down as well.
- Everything else in 9.3 is unchanged.

## 11. Corrections of 7 December 2026 (applied the same day, not deployed)

The project lead asked for three things: trim the small logo files so the client strip looks even, act on all of Janique's open review comments, and remove Maturity Assessments from the site because QualityWorks no longer offers it. The PRISM whitepaper Janique mentioned was uploaded the same day.

### 11.1 Client logos

- The 500 x 500 logo PNGs in `public/clients/` had wide built-in padding. Each file was trimmed to its visible mark plus a 3% margin. `truist.svg` got a tight viewBox.
- Every logo record in `clients.ts` now carries its width-to-height `ratio`. `ClientLogos.astro` draws every logo at the same area rather than the same width (width = square root of 4200 x ratio, clamped to the tile). A wide wordmark (Equinox) and a stacked mark (A-MAN) now carry similar visual weight.

### 11.2 Maturity Assessments removed

- Removed: the `/maturity-assessments/` page, its services record and menu link, its card photo and its references in the photo maps, the Services quick guide and the page map docs. The Full-Stack capability "Agile test assessment & strategy" is also removed, because it sold the Maturity Assessment.
- `/maturity-assessments/` and anything under it redirect to `/services/` (301, in `scripts/gen-redirects.mjs`; the build now writes 22 rules). The redirect works only once the host applies `_redirects`. Locally the old URL shows the 404 page.
- Case studies and industries no longer link to the service. Sagicor now points to Full-Stack Testing, IEHP to Digital & Agile Transformation. The Healthcare, Public sector and Insurance industry pages list other existing services instead.
- **Kept on purpose:** the Sagicor and IEHP case studies still describe the assessments QualityWorks delivered in the past, because they are historical results. The generic "Assess" step in the delivery process is also kept.

### 11.3 Janique's comments

| # | Comment | What changed |
|---|---|---|
| 1 | Home hero cards: headings hard to read | The cards are now near-opaque white with a faint tint at the top, and the titles are slate-900. |
| 2 | Services: the quick-guide cards blend together | Solid white cards on the mint section, a coloured left bar and footer band per practice, and a label naming the practice (Software Quality, Custom Software, AI & Agents). |
| 3 | Maturity Assessments may no longer be offered | Removed (section 11.2). |
| 4 | Full-Stack Testing hero: top of her head cut off | The photo focus moved up (`px-5439391`, 72% 4%). |
| 5 | Is the Managed AI Test Squad still offered? | **Not changed.** Needs Stacy's answer. It was deliberately not added to any new place. |
| 6 | Tech advisory: "add some images to these footer CTAs" | Every detail page (services, industries, case studies, articles, PRISM, careers, contact) now ends with a people photo. Photos come from a pool of pictures not used elsewhere on those pages, so none repeats within a group. |
| 7 | Dedicated Teams: the progress line runs through the step numbers | The line now sits behind the numbered circles. |
| 8 | PRISM: "The 10 dimensions" | Filled from the whitepaper: all ten dimensions with abbreviation, core question, weight (High or Medium) and a one-line definition. A new "How a score is produced" section covers Self-Verification Prompting, AI-Validated AI, the QualityMeter and CI/CD quality gates. |
| 9 | PRISM: "What a PRISM report looks like" | Filled from the whitepaper: what an evaluation returns (overall grade, ten dimension scores, the judge's reasoning, grade distributions, the quality ledger) beside the full 13-step QualityMeter table from A+ (97–100%) to F (0–59%). A three-phase roadmap and a whitepaper card were added. No sample score is shown (Stacy, 2 Dec: no "C+" card). |
| 10 | Insurance: add client logos | Each industry page now has a "{Industry} teams we've worked with" logo row under the hero, using only published logos already on the site. Equinox and Dunmor are left off until their industry is confirmed. |
| 11 | About: "Kingston" | The "Nearshore: Kingston, Jamaica" fact is removed from the About story, following Stacy's 24 Nov "LA/Kingston doesn't help". |

The whitepaper was not copied word for word. These parts were left out: the sentences linking PRISM to "test maturity assessment services" (now discontinued), third-party figures (the judge-model F1 result and benchmark names), and the contact address. The PDF itself is not published: the button asks for it through the contact page until Marketing decides how it is delivered.

Comment threads cannot be resolved from here, because they are not sent to Claude. Janique or another writer can resolve them on the review artifact.

### 11.4 Still open

1. **Managed AI Test Squad** (comment 5): is it still offered? If not, it comes out of the Services page, the quick guide and the navigation.
2. **PRISM commercial model and whitepaper delivery:** is PRISM sold as a service, a licence or a tool? Is the whitepaper a gated or an open download? This is a release blocker on `/products/prism/`.
3. **Kingston elsewhere:** still shown on the Contact page addresses (kept by an earlier CEO decision), the Careers "Two offices" section and job location, the footer (matches the live site), the custom development audience note in `services.ts` ("Nearshore delivery from Kingston, Jamaica"), and the world map and floating labels. Confirm which, if any, should go.
4. **Logo use:** approval to use the client logos on the new site, including the industry rows (section 6).
5. **Equinox and Dunmor:** which industry each belongs to, so they can join an industry logo row.
6. **Historical assessments:** confirm the Sagicor and IEHP case studies may keep describing the maturity assessments delivered at the time.

Screenshots: `docs/review-2026-12-07/`.

## 12. Janique's comments of 10 December 2026 (applied the same day, not deployed)

Three comments on the review preview (version 31). Fixed in the review preview (version 32) and the team preview (version 4).

| Where | Comment | Change |
|---|---|---|
| Solutions menu (every page) | Make "Improve Software Quality" start at the same position as the other headings. | Group headings in wide menus now sit on the top line. All three start at the same height, and the rules under them still line up. `src/components/Header.astro` |
| Agents as a Service, Human oversight photo | The fade runs across his face. Move the image left; most of the left side isn't needed. | The `exec-desk` crop moved from 37% to 80% across, so his face sits in the clear part of the photo, away from the fade. `src/data/peopleImagery.ts` |
| QualityWatcher AI, "Registered and unregistered access" | This came from the old QualityWatcher site. Use what the new site says. | Replaced with "Licensed per system, with unlimited users". It shows the three plans from qualitywatcher.ai/pricing (read 10 Dec 2026): Small, Medium (marked most popular there) and Large Systems, each with its documentation-file and monthly test-execution range and "Custom pricing". Below them is the "Included in every plan" list and a link to the pricing page. No prices are shown, because the site quotes each plan. The "Do I need an account?" FAQ became "How is QualityWatcher AI priced?", from the same page. The P-03 access warning and its release blocker were removed. `src/pages/qualitywatcher-ai-tools/index.astro` |

Still on that page: the "Four QualityWatcher AI tools" cards still show the link status observed on 17 Nov 2026. The product owner should confirm whether those tools are still offered separately on qualitywatcher.ai.
