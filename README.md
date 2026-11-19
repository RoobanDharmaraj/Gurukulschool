# Oakfield School

A custom Next.js website for a fictional Indian school in Bengaluru, from LKG to Class 12. Built with TypeScript, Tailwind CSS, locally hosted fonts and reusable components. Includes the original school website plus four independently designed landing pages. No blog or CMS is included.

## Explore the designs

Use the **Designs** dropdown in the header to open Home 2 or Home 3 directly. Home 3 is the Grove design, formerly Home 5. The same selector is available in mobile navigation and the footer, and includes a link back to the main website. Horizon (the former Home 3) and Home 4 remain available at their existing URLs but are hidden from the menu. The former `/designs/` gallery page and the Journal landing page have been removed. Contact is available in desktop and mobile navigation on the main site and alternative pages.

| Route                | Design   | Direction                                                  |
| -------------------- | -------- | ---------------------------------------------------------- |
| `/`                  | Original | Warm ivory and forest green                                |
| `/designs/heritage/` | Home 2   | Formal navy and gold, full-width photography               |
| `/designs/horizon/`  | Horizon (hidden) | Bold blue and lime, oversized sans typography              |
| `/designs/bloom/`    | Home 4   | Playful lilac and coral, rounded shapes                    |
| `/designs/grove/`    | Home 3   | Immersive green, panoramic photography and organic details |

Each alternative has its own sticky header, responsive mobile navigation, school story, learning stages, school-life section and admission call to action. Admission links lead to the existing enquiry form at `/contact/#enquiry`. They share the school's identity and learning-stage data, while their actual page compositions remain separate. No affiliation, results, fees or facilities have been invented.

The original homepage and all four alternatives also include a full About section with a school-building background and a three-row school profile, Vision & Mission cards, and a practical parent partnership section. Content lives in `src/config/school-content.ts`; shared sections and their theme variants live in `src/components/school/`. They use progressive entrance animations and respect reduced-motion preferences. The profile uses the known class range, four learning stages and Bengaluru location; it does not invent results, founding dates or enrolment statistics.

## Events, notices and gallery

The homepage includes an Events & Notices preview. `/events/` contains the complete filterable board, with event and notice details in accessible dialogs. Update `src/data/school-updates.json` to manage entries; the initial dates and notices are explicitly marked as samples. Replace them with school-approved updates before launch.

`/gallery/` contains a photo gallery with Learning, Creativity and Community filters. Images open in a shared viewer with next/previous buttons, arrow-key navigation and Escape to close. The homepage and campus photo previews link to this page. Update images and captions in `src/config/gallery.ts`; the included photographs are illustrative.

Both pages are linked from desktop and mobile menus and the footer, and included in the sitemap. No CMS or external gallery service is required; rebuild after content changes.

## School chatbot

The floating **Ask Oakfield** chatbot is available across the site. Its questions, answer text, matching phrases, suggested questions and fallback message live in `src/data/school-chatbot.json`. Edit that file to update the knowledge base, then rebuild. Answers use the school details currently available; replace unconfirmed details with verified information as it becomes available.

Matching runs locally in `src/lib/school-chatbot.ts`. It handles full and partial questions, punctuation, common spelling variants and class-number context. Low-confidence or ambiguous questions receive the stored fallback with a Contact link. The chatbot uses no external AI service and keeps the conversation only in memory; refreshing the page clears it. **Start a new chat** clears it immediately.

## Run locally

Requires Node.js 22.18+.

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. The development server serves Next.js and the admission endpoint at the same origin.

```sh
npm run typecheck
npm test
npm run test:browser
npm run build
npm start
```

The production build generates the Next.js static export in `out/` and a standalone Cloudflare-compatible Worker in `dist/server/index.js`. The Worker serves the exported pages, images, fonts and admission endpoint. `npm start` previews that exact production artifact locally.

Build before running `npm run test:browser`. Browser checks use installed Google Chrome and cover desktop and mobile layouts, navigation, image loading, learning tabs, FAQs, the gallery and enquiry validation. Screenshots are written to the ignored `.artifacts/` folder. Stop any existing preview after a rebuild so the browser checks load the latest Worker artifact.

## Structure

```text
src/
  app/
    (school)/          Original pages with a shared school header and footer
    designs/           Four separate landing-page routes (Home 2–5)
    layout.tsx         Root document, typography and progressive scroll motion
  components/
    forms/             Accessible admission enquiry form
    layout/            Shared header and footer
    landing-pages/     Alternative headers, shared school data blocks and scoped styles
    sections/          Homepage sections reused across detail pages
    school/            About, Vision & Mission and family partnership sections
    ui/                Brand, icons and shared headings
  config/              School identity, stages, FAQs and landing-page catalogue
  lib/                 Shared form schema and types
  server/              Admission validation and email delivery
public/images/          Local illustrative stock photography
worker/                 Production request routing and static asset serving
scripts/                Development server and production packaging
tests/                  Admission validation and delivery tests
.openai/hosting.json     Sites deployment identity
```

## Connect the enquiry form

Copy `.env.example` to `.env.local` and configure `RESEND_API_KEY`, `ADMISSIONS_FROM_EMAIL` and `ADMISSIONS_TO_EMAIL`. The sender must be verified in your Resend account. These values are server secrets; never prefix them with `NEXT_PUBLIC_`. Set the same values as runtime environment variables when hosting the Worker.

When these values are missing, the endpoint returns 503 and the interface clearly states that the enquiry was not sent. It only reports success after the email provider accepts delivery. No enquiry is saved to a database, local storage or log by the application. The form includes server validation, consent, a honeypot, size limits, same-origin checks, HTML escaping and delivery timeouts. Before a public admissions campaign, configure host-level rate limiting or bot protection for `/api/admissions`; in-memory limits would not provide reliable protection across Worker instances.

To host only the static `out/` folder, provide a compatible JSON POST service through `NEXT_PUBLIC_ADMISSIONS_ENDPOINT`. A purely static host cannot run the admission handler itself. The endpoint contract is in `src/lib/admission-schema.ts`; successful responses must be JSON and non-2xx responses may include `message` and field-level `errors`.

## School details and SEO

Edit `src/config/school.ts` for the name, actual address, verified contact details, school stages and frequently asked questions. Edit `src/config/designs.ts` for the landing-page catalogue and shared stage descriptions. Page-specific content is in `src/app/(school)/` and `src/app/designs/`. **LKG–Class 12 describes classes, not board affiliation.** No CBSE/ICSE affiliation, history, awards, fees, staff identities or academic results are invented.

Every page has a title, description and canonical URL. Sitemap, robots, social sharing metadata and a custom favicon are included. `school.isDemo` is true, so this fictional demo is intentionally marked `noindex` and crawling is disallowed. Before public launch, replace/approve sample details, set `NEXT_PUBLIC_SITE_URL` to the real origin, approve a real privacy policy, then set `isDemo` to false and rebuild. Add School JSON-LD after the real institution’s details are verified.

## Photography

Images are stored locally, so visitors do not make image requests to third-party sites. Photographs are illustrative stock photographs and do not depict an actual Oakfield campus. The Indian school images used on the current pages are:

- `india-children.jpg`: Akshaya Patra, [Pixabay](https://pixabay.com/photos/children-india-education-classroom-876543/), Pixabay Content License.
- `india-classroom.jpg`: Haseeb Modi, [Unsplash](https://unsplash.com/photos/a-group-of-children-sitting-at-desks-in-a-classroom-OcDJhBm8Jnc), Unsplash License. Depicts a classroom in Chennai, used illustratively.
- `india-community.jpg`: Rohan Batra, [Pexels](https://www.pexels.com/photo/happy-school-children-in-india-celebrating-together-40582287/), Pexels License.

`public/images/school-building.png` is an original illustrative image made with the built-in image-generation tool. It depicts a fictional Indian school and is not a photograph of an actual Oakfield campus. Its transparent background lets it sit behind the About section in each colour scheme. The full generation prompt and asset notes are in [docs/assets/school-building.md](docs/assets/school-building.md).

Other supporting stock images and original source assets retained in the project:

- Hero classroom: `photo-1588072432836-e10032774350`
- Classroom: `photo-1509062522246-3755977927d7`
- Early years: `photo-1587654780291-39c9404d746b`
- Creative materials: `photo-1513364776144-60967b0f800f`
- Library: `photo-1507842217343-583bb7270b66`
- Campus: `photo-1562774053-701939374585`
- Sport: `photo-1526232761682-d26e03ac148e`

The UI uses DM Sans, DM Serif Display (bundled locally via Fontsource) and Lucide icons. Respect their included open-source licences.
