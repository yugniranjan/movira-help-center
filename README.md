# Movira Help Center

Public support documentation for the Movira360 location operations platform. The site is built with Next.js App Router and statically renders its documentation routes for fast delivery and search indexing.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Environment files are separated by runtime:

- `.env.development` — shared development defaults
- `.env.production` — public production URLs
- `.env.example` — deployment variable reference

## Production

Copy `.env.example` to the environment used by your deployment platform and set the public URLs. Then run:

```bash
npm run build
```

The production build is a static export written to `out/` for private S3 and CloudFront hosting. AWS infrastructure is defined in `infra/aws-static-site.yml`.

Production is configured for `https://help.movira360.com`. Every push to the `main` branch builds and deploys through `.github/workflows/deploy-help-center.yml`; the workflow can also be started manually from GitHub Actions.

Documentation content lives in `lib/docs.ts`; the Workforce and employee-portal guides are maintained in `lib/workforce-docs.ts` and included in the same article registry. Add a category or article to that registry and its route, search entry, sidebar link, sitemap entry, and related-article links are generated automatically.

## Staff and employee documentation

Open `/categories/workforce/` for the Staff & employee portal guide collection. It has manager/employee starting points, audience filters and five task groups. Existing article URLs remain valid.

- `lib/workforce-docs.ts`: task instructions, examples, prerequisite notes and troubleshooting.
- `lib/workforce-navigation.ts`: ordered topic groups and audience classification. Every Workforce article must appear in exactly one group. Shared guides can appear under both audience filters without duplicate URLs.
- `lib/docs.ts`: the shared registry and relevant related-guide selection. The two existing schedule/attendance overview articles keep their original URLs here.

When adding a guide, use a task title, identify the application and required access, list numbered steps, explain the expected result and link to the next relevant task. Keep policy settings separate from role permissions. Verify UI labels and current source behavior; do not infer a feature from another vendor’s documentation. Never include real credentials, customer records or private employee details.

Sections can contain `paragraphs`, `steps`, `bullets`, `callout`, `flow` (ordered arrow steps), `table` (column names and row cells) and `links` (article slug and label). New content fields are also indexed by help search. Static export creates article pages and sitemap entries; validate internal links, unique article/section IDs, audience filters and related guides after changes.

Run `npm run typecheck`, `npm run lint` and `npm run build`. Preview the generated site locally before publishing. A push to `main` deploys this site, so documentation edits should be reviewed before pushing.
