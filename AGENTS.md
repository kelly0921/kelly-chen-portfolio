# Kelly Chen portfolio

Public personal portfolio. React and Vite, npm, built as a static site for Cloudflare
Pages. This repository is public.

## Commands

- Setup: `bash scripts/agent-setup.sh` (frozen `npm ci`, no credentials)
- Check: `bash scripts/agent-check.sh` (tests, build, then serve and request local files)
- Develop: `npm run dev`; tests only: `npm test`

There is no lint or type-check script. A passing check does not cover visual appearance
or animation, so look at changed pages in a browser at desktop and mobile widths.

## Where things are

- `src/main.jsx` page components; `src/siteRouting.js` hash routes such as `/#projects`
- `src/portfolioData.js` and `src/ProjectProfiles.js` copy and structured content
- `src/styles.css` main styling, with smaller CSS files beside their components
- `public/lanterns/` homepage story; `vite.config.js` inlines its opening into the build
- `docs/portfolio-design-system.md`, `docs/lantern-direction.md` read before visual changes
- `docs/production-readiness.md`, `docs/portfolio-content-reconciliation.md` read before
  editing claims or metrics
- `docs/ai/workspace.md` branch map, verified results, hosting notes and how to continue

## Rules

- Never commit private business, patent, applicant, contact or financial material.
- Merging to `main` can publish the site, and pushing any branch can publish a preview.
  Do not merge or deploy without Kelly's approval.
- Do not add `.nvmrc` or `.node-version`: Cloudflare Pages reads them and would change
  its build runtime.
- Do not submit linked forms or applications while testing.
- Keep `backup/*` branches as they are. One writer per branch.
