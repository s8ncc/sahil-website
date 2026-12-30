# Sahil Singh Portfolio

A simple, centered portfolio with crimson highlights, written for recruiters and
professors. Sections start closed. Light by default, with a dark toggle in the
corner.

- `app/page.tsx`: the home page text
- `app/data/portfolio.ts`: links, research roles and papers. Roles and dates match
  the résumé PDF, so update both together
- `scripts/resume/resume.html`: the résumé. The command that turns it into the PDF is
  at the top of the file
- `app/data/links.tsx`: outside links, and the names that become links in longer
  text
- `app/projects/projects-data.ts`: projects
- `app/globals.css`: colours are the variables at the top

## Local development

Prerequisite: Node.js `>=22.13.0`.

```bash
npm ci
npm run dev
```

## Validation and production build

```bash
npm test
npm run lint
npm run build
```

The production build is a static export. `vercel.json` configures Vercel to
install with `npm ci`, run `npm run build`, and serve the exported site from
`dist/client`.

## Portfolio analytics

Open the Vercel project's **Analytics** tab to see page views, estimated unique
visitors, approximate countries, device types, browsers, and operating systems.
If the dashboard prompts you to enable Web Analytics, do that before deploying.

Filter **Pages** by `/read/` to see which résumé and paper viewer pages were
opened. These are page views, so they work on Vercel Hobby without paid custom
events. They don't prove that a PDF was read or count direct PDF URLs and outbound
links. If you want to measure a shared document link, share its `/read/` address.

The site sends no names or emails, strips query strings and fragments from event
URLs, and suppresses events for Global Privacy Control and the existing owner
opt-out. Vercel reports aggregate analytics, not visitor identities.
