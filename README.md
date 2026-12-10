# Individual portfolio

**[Open the live VitePress documentation](https://dhruvi.live/)**

**[Live Portfolio](https://dhruvi.live/portfolio.html)** · [Case studies](https://dhruvi.live/portfolio.html#selected-work) · [Résumé draft](https://dhruvi.live/portfolio.html#resume-draft)

## Review 1 · Career research

**Research question.** Which career direction best aligns my UX and product design skills with my goal of working across AI, technology, and business operations?

### Employer evidence

Original employer postings checked November 11, 2026. This is the access date. The skill gaps below are research hypotheses.

- **Palantir · Forward Deployed Software Engineer, New Grad – Commercial.** New York. Engineers solve technical problems with customers and build software around their needs. The posting requires programming proficiency and graduation in December 2026 or spring 2027. It lists an estimated $135,000–$145,000 annual salary. The gap to investigate is building and deploying production software. The posting supports the engineering comparison. The amount of AI work on a given project remains an open question. [Employer posting](https://jobs.lever.co/palantir/2e6b0ac8-83e9-4be5-a3aa-cf319f751728)
- **DoorDash · Product Design, Entry-Level (2027 start).** San Francisco or New York. Designers work with product, research, data, and engineering to prototype, test with users, and ship changes. The posting describes AI as part of design exploration and prototyping. The gap to investigate is documenting how AI-assisted design choices hold up in user testing. [Employer posting](https://careersatdoordash.com/jobs/product-design-entry-level-2027-start/8188161/)
- **Accenture · Entry Level Advisory Program – Sourcing & Procurement Analyst.** The posting lists Atlanta, Boston, Chicago, and New York City and calls for some travel. Analysts evaluate client spending, recommend sourcing improvements, and use AI in daily procurement workflows. They are expected to design, revise, and validate AI outputs. AI duties and locations rechecked November 12, 2026. The posting requires an anticipated bachelor's or master's graduation no later than May 2027 and gives December 11, 2026 as its expected closing date. The gap to investigate is procurement domain knowledge and analytical consulting. I use this as the AI-enabled operations example because the work applies AI to sourcing and procurement in a consulting practice. [Employer posting](https://www.accenture.com/us-en/careers/jobdetails?id=R00367105_en)

### Career directions

AI product design uses prototyping and user testing to decide what to build. AI-enabled operations uses data analysis and process knowledge to improve business decisions. FDE provides an engineering benchmark because the Palantir posting explicitly requires programming proficiency. These comparisons reflect the listed responsibilities. The postings give limited evidence about how teams divide their time.

**Next step.** Prototype an AI-assisted supplier comparison workflow using sample data. Test whether a reader can trace a recommendation to the data behind it. Record one revision and what the test suggests about the design and operations directions.

### Portfolio plan

**Proposed reader.** An early-career UX or product design hiring manager scanning for evidence of research, prototyping, and collaboration.

- **Bauhaus with subtle glass effects.** Use a geometric grid, strong type, and restrained color. Favor high-contrast cards so job requirements and sources are easy to scan.
- **8-bit RPG.** Use a pixel-inspired map and role cards to illustrate alternative paths. Test whether readers can find a source without learning the navigation metaphor.
- **Initial choice.** Prototype the geometric layout first. Ask a partner to locate an employer requirement and its source before deciding whether to add game-inspired navigation.

Possible short stories to develop from real projects: a research finding that changed a design, a prototype revised after user feedback, and a design tradeoff made with an engineering or business partner.

### Review and submission

- Publish the career research site and submit its URL with the GitHub repository URL. Add reciprocal links once the separate AI/programming exploration site has a URL.
- Ask a classmate to find the comparison, identify the assumption about FDE technical depth, and verify it against the Palantir posting.
- Have the reviewer record a specific finding in a GitHub issue. Reply with the decision and reasoning, link any accepted documentation change and its verification, then ask the reviewer to retry before closing a resolved issue.
- Keep the full career reflection and personal eligibility circumstances in private Canvas. Include a transcript if adding audio.

## Development and testing

Use Node.js 24 LTS and npm. Install dependencies with `npm ci` and run `npm run dev` for the VitePress development server.

Run the complete quality suite locally from the repository root:

```sh
npm ci
npx playwright install chromium
npm run lint
npm run typecheck
npm run test:run
npm run build
npm run test:e2e
```

On Linux hosts that need Chromium system dependencies, use `npx playwright install --with-deps chromium`. `npm run test` starts Vitest in watch mode. `npm run build` writes the static site to `docs/.vitepress/dist`. Playwright starts its own production preview and exercises both mobile and desktop. `npm run test:a11y` runs the Axe subset against an existing production build. Axe scans WCAG 2.2 AA and earlier applicable tags. Serious and critical violations fail the suite. Playwright stores its report in `playwright-report/`.

The **Portfolio checks** workflow runs the quality suite on pull requests into `main`, pushes to `main`, and manual runs. **Deploy portfolio to DigitalOcean** builds the static site for the domain root and deploys on pushes to `main` or manual runs from `main`.

The deployment uses the `DROPLET_HOST`, `DROPLET_USER`, `DROPLET_SSH_KEY`, and `DROPLET_KNOWN_HOSTS` Actions secrets. It updates `/home/deploy/dhruvi-portfolio`, restarts `dhruvi-portfolio-live`, and restores the previous release if the production HTTPS check fails.

To redeploy manually, open **Actions → Deploy portfolio to DigitalOcean → Run workflow** and select `main`. After the run passes, compare its commit SHA with the value at [deployment-revision.txt](https://dhruvi.live/deployment-revision.txt).

For browser access to the droplet, choose **Actions → Connect → Web Console** in the DigitalOcean dashboard and enter `deploy` as the username. The dashboard's default `root` console login rejects authentication.

The production build passed before the testing sprint. Initial Axe scans found that portfolio monogram labels omitted their visible text and that the VitePress search keycaps disagreed with the button name. The current markup includes the monogram in the accessible label and exposes the search shortcut separately. The current project galleries display captioned evidence directly, so the browser suite checks visible evidence and inline project selection.

## Visual alternatives in practice

| Concept | Palette | Example on the career comparison page |
| --- | --- | --- |
| Bauhaus with subtle glass effects | Warm paper `#F7F3E8`, ink `#19212B`, cobalt `#2346C7`, and ochre `#E8AF30` | A strict grid places the three roles in aligned cards. Each card shows the role, a short requirement, and an employer source link in the same order. Use opaque paper behind text and reserve translucent glass for a small decorative header panel. |
| 8-bit RPG | Midnight `#131B2E`, slate `#24324A`, cream `#FFF4D6`, mint `#74E0B5`, and gold `#FFD166` | A pixel-art map shows three destinations for the same roles. Selecting a destination highlights its corresponding role card. A visible list of role cards also gives readers direct access to each employer source. Use pixel lettering for map labels and a readable sans serif for the evidence. |

Try the same review task with each concept: find one requirement for the Product Design role and open its employer posting. Record the first click and whether the reader needed a hint. The geometric layout remains the first prototype.

## Winning style — Retro Bauhaus

I chose Retro Bauhaus for its clear hierarchy and the way the collage adds personality to a structured layout. The winning moodboard pairs oversized black type and a clean grid with overlapping vintage cameras, Polaroids, vinyl, film strips, checkerboard patterns, retro technology, and hand-drawn stars.

Use pure white (`#FFFFFF`) for the page and cards, near-black (`#151515`) for type and structure, and cream (`#E9DCC8`) for soft shadows. Use dusty pink and mustard as occasional accents. Keep employer requirements, navigation, and source links aligned and easy to scan. Let the decorative composition overlap within the hero and stack below the text on narrow screens.

A partner can check the layout by finding DoorDash’s AI-related responsibility, opening the employer source, and explaining why it matters.

See the [VitePress portfolio plan](docs/portfolio.md#winning-style--retro-bauhaus) and [issue #3](https://github.com/dhruvi0805/individual_portfolio_/issues/3). The alternatives above document the earlier exploration.
