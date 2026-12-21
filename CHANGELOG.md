# Changelog

All notable changes to winslowtandler.com are documented in this file.
Versions follow the MAJOR.MINOR.PATCH.MICRO format.

## [0.3.9.13] - 2026-12-20

### Changed
- Every case study now follows one section order: The Problem, The Product Decision, What It Does, Results or Current Status, Role, and a platform section. AI-Native Delivery, Ongoing Ownership and Building with AI are folded into Role, and CLAUDE.md describes the new order.
- Threadbase: the section on organizing around AI is replaced by two sentences on direction; Current Build and Planned are merged into Current Status.
- Response Desk, Threadbase Extraction Lab, Short Rates Desk and the Agent Build System article no longer describe dated test runs, fixes or incidents.
- Skills Bazaar is marked live with a small team, with the broader January rollout to about 2,000 people across 14 organizations.
- Event Swag Agent is marked archived; it was shelved when the operations team was reorganized.
- Pathfinder drops the "third of Microsoft" claim and states that it was the only centralized change-management, training and reporting platform in CSS.
- The Projects page introduction now lists Response Desk and the Agent Build System.

## [0.3.9.12] - 2026-12-11

### Added
- Skills Bazaar case study, covering the Copilot skills registry and its December rollout plan.

### Changed
- Simplified copy across the homepage, projects index, contact page, footer, social preview, and nine existing case studies.

## [0.3.9.11] - 2026-12-07

### Changed
- In the Agent Build System article's December 5 section, the line about the accuracy test's low scores now reads "The low scores came from errors in the test's answer key."

## [0.3.9.10] - 2026-12-07

### Changed
- The Agent Build System article now links to Tandem near the top as well as at the end, in a short paragraph after the description of my role.
- In the article's December 5 section, the explanation of the accuracy test's low scores is shorter. It now says the scores were the test's fault because its answer key was wrong, and that every fact the reader accepted was right against a corrected key.

## [0.3.9.9] - 2026-12-07

### Added
- The Agent Build System article now ends with a link to Tandem, the open-source version of the process, at github.com/wtandler/tandem.

## [0.3.9.8] - 2026-12-07

### Changed
- The Agent Build System article is rewritten as a shorter, conversational piece of about 800 words, down from about 2,150. It covers why I built the system, the rulebook, the agents, the path from request to release, how review ends, what I decide, and the December 5 day. The step-by-step pipeline, the loops section, the operations section and the closing list of advice are removed. All four diagrams stay.
- The article's summary now describes the build system. It previously repeated a description of Threadbase.

## [0.3.9.7] - 2026-12-06

### Changed
- In the Agent Build System article, the job-change paragraph no longer opens with "My job changed." It now starts directly with "I used to define every feature and component of Threadbase myself, one at a time."

## [0.3.9.6] - 2026-12-06

### Changed
- In the Agent Build System article, the rulebook section now opens with "After four rounds of trial and error, I wrote the specs first."

## [0.3.9.5] - 2026-12-06

### Changed
- The job-change paragraph in the Agent Build System article now describes my role correctly. I set the goals, objectives, constraints, budgets and deadlines, and I define the rules and process the agents work within. A coordinator agent runs everything else inside those boundaries and brings me only the decisions a person has to make. The previous wording said I decide which agent does which job, which I don't.

## [0.3.9.4] - 2026-12-06

### Changed
- The Agent Build System article's second paragraph now says how my job changed. I used to define every feature and component of Threadbase myself. Now I manage the system that builds it: I set the agents' rules, decide which agent does which job, tighten the reviews and release checks when something slips through, and step in only for decisions a person has to make. This replaces the earlier one-line description of my role.

## [0.3.9.3] - 2026-12-06

### Changed
- In the Agent Build System article, the history near the top now gives the reason for the build system. Each of the four earlier versions grew too complex for the models to handle without strict guardrails and a real build system, and feature-by-feature planning in the coding agent's plan mode failed. That showed the agent infrastructure had to scale with the product. The sentence crediting faster models for this version is removed.

## [0.3.9.2] - 2026-12-06

### Changed
- The Agent Build System article is now titled "Agent Build System" on its page, in the browser tab and in link previews, the same way other case studies use their product or project name. The old headline ("I built the team that builds my product. Most of the team is AI.") is gone, and the page no longer needs a separate `listTitle` for the projects table. The body is unchanged.

## [0.3.9.1] - 2026-12-06

### Changed
- The Agent Build System article has had an editorial pass. Its headings are plainer, each paragraph opens with its point, terms an outsider wouldn't know are explained, and repeated material is cut. Every fact and number is unchanged.
- The article now names Threadbase and links to its case study. It states plainly that the build system is general: roles, review rules, loops and release gates don't depend on the product, and only the rulebook is specific to Threadbase. Hedged wording is removed throughout.
- Fact corrections from the project records: every specification statement has a permanent ID, and about 355 of them are ranked Binding. The December 5, 2026 accuracy test now separates the three reasons documents didn't finish from the answer-key errors behind the low scores.
- The Threadbase case study links to the article ("How Threadbase is built: Agent Build System").

## [0.3.9.0] - 2026-12-06

### Added
- A long-form article, "I built the team that builds my product. Most of the team is AI.", at `/projects/ai-agent-build-system`. It explains the AI-agent system that builds my program-management product, from rulebook and roles to review, releases and the owner's decisions. It is listed under Independent products and research as "Agent Build System".
- Four diagrams in the article (request to release, who does what, review convergence, when the owner gets asked), drawn in the site's paper, ink and navy palette. Each opens at full size when tapped.
- Two optional frontmatter fields for project entries: `longform: true` exempts a long-form article from the 1,400-word case-study limit, and `listTitle` sets a shorter name for the projects table while the page keeps its full headline.

## [0.3.8.3] - 2026-09-25

### Changed
- The claret rebrand now covers every Second Order piece: Issues 01 through 07, 06b, the sidebar ("The 7% Problem"), and the addendum, plus the research landing and archive pages. Every exhibit chart and every companion deck are republished in the new palette; nothing on the site still carries the old amber or red.
- Most issues (01-06, 06b, 07, the sidebar) were rebuilt from source in the Second Order repo: exhibits, report PDF, and deck. A few exhibit images per issue had no live generator script (superseded by a later chart), so those, like Issue 11 last release, were recolored directly rather than regenerated; the chart data and layout are unchanged. The addendum has no separate report PDF or deck on the site, so only its page recolors.
- Fixed a null-byte corruption in the sidebar's PDF builder script and a missing `qpdf` dependency that blocked Issue 07's build, both in the Second Order repo's local checkout, not committed there.

## [0.3.8.2] - 2026-09-25

### Changed
- Second Order Issues 11 and 12 follow the new claret accent (`#8C1D40`), matching the rebrand from Second Order's own project (amber `#C97B1D` and the separate risk red are retired there). Every exhibit chart, the companion deck, and the page's own accent color are republished.
- Issue 12's exhibits, report, and deck were rebuilt from source in the Second Order repo. Issue 11's page prose and source data are no longer available there, so its four exhibit images were recolored directly (amber to claret, red to ink) rather than regenerated; the chart data and layout are unchanged.

## [0.3.8.1] - 2026-09-25

### Removed
- The "How I work" disclosure row on the homepage. Its three steps (start with the work, define the product, own it in production) restated what the hero and every case study already show, so the hero now leads straight to the Microsoft ecosystem row and the project table.

## [0.3.8.0] - 2026-09-25

### Changed
- One-hue palette: the rust accent is gone. Kickers and the in-progress status use a lighter steel navy (`--accent-label`, 5.7:1 on paper), and prose links darken to `--accent-hover` on hover instead of turning rust.
- Status reads by shape as well as shade. A small pill shows a filled dot for live and completed products and a hollow ring for in-progress and archived ones, with plain labels ("In progress" instead of "IN-PROGRESS"), on the project lists and the case-study header.
- Project lists on the homepage and projects page are a ruled table with Product, Status, and Started columns instead of boxed cards. Platforms are plain text separated by slashes, here and on the case-study pages (header platforms and the technology list), and the numbers in each summary are set in ink so a skimming reader catches them. On phones the status and date sit above each product.
- The hero has real scale: the name is 60px semibold with tight tracking, and the opening paragraph is larger and in full ink. The nav wordmark is set in normal case instead of spaced capitals.

### Fixed
- The site now renders in Geist. The font variables were set on `<body>`, but `--font-sans` is declared on `:root` and references them, so every page fell back to the system font.

## [0.3.7.0] - 2026-09-24

### Added
- Second Order Issue 11, "The Firm's Practice and the Worker's Judgment" (September 11, 2026), with its companion deck. Four experiments show AI output rising most for the newest workers; two trials that took the AI away found unaided scores flat or lower.
- Second Order Issue 12, "Data Centers: The Host's Terms" (September 14, 2026), with its companion deck. It tests the objections to data centers against the records in Quincy, Loudoun, Abilene and Virginia, across ten exhibits.
- Both pages open with the issue's summary, which replaced the claim box on the PDF covers from Issue 11 on, and link source names inline to the underlying paper or release, as the PDFs do.
- `test/research.test.ts` checks the hand-published research pages against each other: every internal `/research/` link resolves, every issue page's `<title>`, masthead and archive row agree, the landing feature and recent-issue rows carry each page's title and date, each previous/next link opens the issue its label names, and the case study's issue count matches the archive.

### Changed
- The research landing page features Issue 12; Issue 11 and Issue 07 join the recent issues, and the archive lists both new issues.
- The Second Order case study counts nine shipped issues and describes the current issue format (4 to 10 exhibits, an opening conclusion, numbered evidence sections, a boxed second-order effect, the indicators to watch next, and a source list) instead of the original skeleton.
- Issue 07 links forward to Issue 11, and Issue 11 to Issue 12, as Issues 06 and 06b link forward.

## [0.3.6.2] - 2026-08-18

### Changed
- The Second Order case study links to the published issues from the header, where every other project with a live destination already had a button. It was the only project with no `url` in its frontmatter, so the only path to the research notes was a link buried at the end of a paragraph halfway down the page.
- Case studies can name their primary link with an optional `urlLabel`, defaulting to "View live". Second Order uses "Read the published issues" because the destination is a research archive, not a running app.
- The in-body link to the research notes stands as its own paragraph instead of trailing a long block.

## [0.3.6.1] - 2026-08-18

### Added
- Pathfinder case study: the change-management command center on Dataverse and Power Platform built and run at Microsoft from launch in 2020 through 2023, used by about 1,000 change managers, program managers, and sponsors across 14 divisions. First use of the completed status; it renders fifth in the enterprise group.
- Pathfinder and the Azure DevOps Portfolio Extensions now cross-link: the extensions build on Pathfinder, which is still in production across the same 14 divisions two years after the ownership handoff. The extensions case study gains the resume-level mechanics: Azure AI Foundry drafting against the live governed taxonomy with atomic Dataverse saves, source links, and drift detection; a Resources roster tab and project-level Capacity hub with peak staffing analysis.

### Changed
- Second Order card summary says "independent weekly research briefing" instead of "weekly client research briefing"; the product is independent research, not client work.
- CoachGPT card summary leads with what it is in the positioning story: an early AI-native product and the origin of the current build approach, per the alignment brief's recommended card emphasis.

## [0.3.6.0] - 2026-08-18

### Changed
- Repositioned the site around one professional identity per the August 2026 resume alignment brief: AI Systems Architect and Product Builder for enterprise change and program management. New hero (kicker, first-person value proposition, AI-native delivery line); the six-domain list is gone. "How I work" and "Microsoft ecosystem" sit between the hero and the cards as collapsed briefing-style disclosure rows (native details/summary, no JavaScript), so enterprise cards and then independent cards follow directly for a reader scanning the work.
- Replaced the Agentic Intake prototype case study with the launched product: live as a v1, 60 programs per quarter, preparation down from 6-10 hours to about 10 minutes with human approval, demonstrated to VP leadership with rollout follow-ups scheduled across 4 divisions. The page moved from `/projects/css-agentic-intake` to `/projects/agentic-intake` with a permanent redirect (the old slug carried an internal acronym).
- Added a combined case study for two Azure DevOps Boards extensions used across 14 divisions: an AI-assisted change assessment (under a minute per assessment, roughly 150-200 hours of monthly data entry saved) and a 12-month resource and capacity planning product.
- Rewrote Threadbase against the current product build: proactive portfolio intelligence with source-linked findings, human governance, explicit uncertainty, and the deployed core Azure workflow, with executive briefings and deeper cross-portfolio analysis in progress.
- Updated Event Swag Agent with ownership, scale, and the estimated $250K annual savings; the product is in final testing with the operations group.
- Added a category model (enterprise, independent, earlier) with a "completed" status, product-level platform card tags, and one-line ownership labels. Implementation stacks moved into a "Technology used in this product" section on each case page. The homepage and project index group enterprise work first; Short Rates Desk, Second Order, and Lamp & Rose are labeled independent and unfeatured; CoachGPT files under earlier work.
- Updated shared copy: contact page ("Work with me"), footer line, site metadata, and the Open Graph card now carry the professional title and enterprise focus.
- Short Rates Desk notes the senior trader critique now being added to the review workflow.

## [0.3.5.8] - 2026-07-20

### Changed
- Republished Second Order Issue 07 from the clean-room final sources. New title ("How Long Can an AI Chip Earn?"), new claim box, seven numbered evidence sections typeset verbatim from the evidence-run file, a closing summary, and the Second-Order box, all six exhibits in place. Issue date is July 20, 2026 on the page, the landing feature, the archive row, and the deck cover. Companion deck re-exported and linearized.
- Exhibits now use the treatment the pre-rewrite issue had. Exhibits 1 and 5 are tables, so they ship as native HTML that reflows into labeled cards on phones rather than shrinking to unreadable raster; each card reads name, then the prefill/decode pair on one line, then the system detail, then the finding set off by an accent rule, so a restacked row scans in one beat instead of five same-weight lines. Exhibits 2, 3, 4, and 6 are charts and serve a 1040px portrait redraw under 640px, regenerated from the clean-room captions. The page is 767KB, 34KB more than 0.3.5.7: it carries six exhibits rather than four, with a second responsive variant for each of the four charts, offset by Exhibits 1 and 5 becoming text instead of images.
- Selected sources render one citation per line with linked URLs, and the list grew from 11 entries to 15. Four sources the prose leaned on were unlisted, including the claim the issue exists to test (Gavin Baker, Invest Like the Best 473), the DeepSeek $0.28 output anchor carried in both the claim box and the summary, the Silicon Data token index behind the $1.75 print, and the AIMultiple index behind the 41.7% A100 decline. Exhibit 5's aircraft-finance sequence is now cited as well.
- The price anchor reads "the June 2026 Silicon Data token index" rather than "the June 2026 SDLLMTK index". SDLLMTK is the index's real code, but the bare acronym was undecodable on the page and Exhibit 2's own source line already used the plain name; the code now appears only in Selected Sources, defined and linked.
- Added a revision note at the foot of the issue recording that the text was edited for readability after first publication, with the conclusion, data, and sources unchanged.

### Fixed
- Exhibit tables are reachable by assistive technology: exhibit titles are headings rather than styled paragraphs, each table is named by its title, the visually blank verdict column has an accessible name, and the columns whose meaning the layout carries visually (the prefill/decode pair, the finding) carry a label that is announced only once the table restacks, so desktop does not announce each header twice.
- Exhibit images declare their intrinsic width and height, so an exhibit no longer collapses to zero height and shoves the following prose down as it decodes.
- Tinted exhibit rows sat 10px left of the text column on phones; the row was over-constrained, so the background bled into the left gutter and stopped short on the right.
- Long source URLs wrap at overflow instead of breaking at arbitrary characters.

## [0.3.5.7] - 2026-07-16

### Changed
- Republished Second Order Issue 07 from the updated source. Prose revised in six paragraphs (subtitle, scope note, claim box, sections 02 and 04, sources), and the companion deck re-exported and linearized from the rebuilt pptx.
- Exhibits are now responsive, using the web exhibit set authored in the second-order repo: Exhibits 1 and 5 render as native HTML tables that reflow into labeled rows on phones, and Exhibits 2, 3, 4, and 6 are picture elements serving a 1040px portrait redraw under 640px and the 1794px print chart above it. Page weight drops from 2.58MB to 733KB (quantized web PNGs plus native tables). This replaces the print-exhibit-only rendering and resolves the mobile-legibility problem the reverted 0.3.5.5 lightbox had aimed at.

## [0.3.5.6] - 2026-07-15

### Reverted
- Removed the Issue 07 tap-to-enlarge exhibit lightbox added in 0.3.5.5: the enlarged view rendered too large on phones. To be revisited. The exhibits, prose, and bordered closing box are otherwise unchanged from 0.3.5.5.

## [0.3.5.5] - 2026-07-15

### Added
- Second Order Issue 07: tap-to-enlarge for exhibits on phones. The exhibits are wide charts that shrink to illegibility at phone width, so each one now opens full-screen on tap (a "Tap to enlarge" hint shows on screens <=640px). The enlarged view renders the chart at ~2x the viewport width (roughly the same scale it reads at full-width on a desktop) and pans horizontally; tap anywhere or press Escape to close. Dependency-free inline CSS/JS; desktop is unchanged apart from a zoom-in cursor.

### Changed
- Republished Issue 07 from source.

## [0.3.5.4] - 2026-07-15

### Changed
- Second Order Issue 07: dropped the shaded fill on the closing Second-Order Effect box (white background) while keeping the exhibits exactly as in the source files (their own panel backgrounds, inset by the box padding). The section stays framed by the border that sits wider than the text column, so each exhibit now reads as a card on white inside the wider frame. Completes the closing-box design started in 0.3.5.2-0.3.5.3.

## [0.3.5.3] - 2026-07-15

### Changed
- Second Order Issue 07: reverted the closing box to its shaded panel with the exhibits unchanged (as in the PDF), and instead framed the whole Second-Order Effect section in a border. The border sits wider than the text column (negative side margins outdent it ~26px past the body text on each side), so the prose and exhibits sit inset with a margin inside the border. Supersedes the white-background treatment in 0.3.5.2.

## [0.3.5.2] - 2026-07-15

### Changed
- Second Order Issue 07: the closing Second-Order Effect box is now bordered rather than shaded. The filled `#F4F6F9` panel made the box and its three panel-backed exhibits (DDTL terms, aircraft-finance layers, counterparty recurrence) read as one flat grey slab with no separation. It now uses a white background, a 4px cobalt top rule, and a 1px hairline border, so each exhibit reads as a distinct card on white; prose is inset and the exhibits run full-width to the border. The top Claim box stays shaded (compact prose callout, consistent with issues 01-06).

## [0.3.5.1] - 2026-07-15

### Fixed
- Second Order Issue 07: the three closing exhibits (DDTL terms, aircraft-finance layers, counterparty recurrence) were stacked in a row after the Second-Order Effect box. They now sit inside the box, each directly under the paragraph that cites it, matching the source document. These exhibits are rendered with the box's panel background (#F4F6F9), so they read as titled sections of the box rather than loose charts.

## [0.3.5.0] - 2026-07-15

### Added
- Published Second Order Issue 07, "The Ten-Year GPU" (Capital & returns). The issue tests the claim that disaggregated inference can extend a deployed GPU's economic life toward ten to fifteen years: the architecture is being built, but across five public operators debt still ends by year six, and only IREN cleanly ties asset, customer, and debt to one five-year clock. New standalone page (`second-order-issue-07-the-ten-year-gpu.html`) with six embedded V7 exhibits and a companion deck (`second-order-issue-07-deck.pdf`).
- Wired the new issue into navigation: it becomes the featured latest issue on the Second Order landing page (Issue 06's two parts move into Recent issues), heads the archive under Capital & returns, and is linked forward from Issue 06 Part II. Case-study copy updated to seven shipped issues.

## [0.3.4.8] - 2026-07-10

### Changed
- Republished Second Order Issue 06 with the updated Exhibit 4: the belt price-change chart now carries CPI (+3.3%) and U.S.-average (+8.6%) reference lines so a state's distance past the national line reads as the belt-specific increase, not general inflation. Section 02 gains the matching real-terms framing (national bill up about 5 percent after inflation; the belt's leaders from Virginia near 11 percent to D.C. near 19). Companion deck re-exported and linearized.

## [0.3.4.7] - 2026-07-10

### Fixed
- Second Order Issue 06 and its Part II companion had two shaded boxes the source document does not use. Un-boxed the "Summary" section (now a plain "Summary · The read" section heading over prose) and folded the "What would change our mind" watchlist paragraph into the "Second-order effect" box as its second paragraph. Each page now shows exactly two shaded boxes, The Claim and The Second-order Effect, matching the document.

## [0.3.4.6] - 2026-07-10

### Changed
- Republished Second Order Issue 06 Part II ("Who Pays for the Buildout") with a §05 prose edit: the duration mismatch is explained plainly and the ~3-year commitment is grounded in AEP Ohio's minimum-charge and exit terms (about three years of minimum charges on a contract that runs at most twelve), and the SECOND-ORDER box sentence is reworded to match. Exhibits and companion deck unchanged.

## [0.3.4.5] - 2026-07-10

### Changed
- Republished Second Order Issue 06 from the latest source (voicing pass + aligned deck). Exhibit 1 is now indexed to 2001 = 100 against the CPI (the high-regulation states run well ahead of inflation; the top data-center states roughly keep pace). Prose revoiced across sections 01, 02, and 04 (Rutgers and EPRI consolidated, paragraph openings varied, section 02 tightened) and the companion deck re-exported and linearized to match. Part II is unchanged.

## [0.3.4.4] - 2026-07-09

### Changed
- Second Order Issue 06 and its Part II companion now render the "Scope & method" section as a lightweight editorial note (small slate label plus muted text) instead of a highlighted slate box, matching the source document where only THE CLAIM is boxed.

## [0.3.4.3] - 2026-07-09

### Changed
- Republished Second Order Issue 06, "The Wrong Kind of Scarcity," from the updated source: rebuilt the reading page and companion deck. New content adds a delivery-versus-production exhibit (now 9 exhibits, up from 8) with current EIA utility-account data (real generation spending down about 24 percent 2003 to 2023, transmission nearly tripled, distribution up 160 percent to a record $50.9 billion), simplifies the prose, and renumbers/interleaves the exhibits. Deck re-exported and linearized. Part II is unchanged.

## [0.3.4.2] - 2026-07-09

### Changed
- Linearized and losslessly recompressed all 8 Second Order deck PDFs in `public/research/` (`qpdf --linearize --object-streams=generate --recompress-flate`). Total 6.3MB to 5.74MB (-8.9%, 549KB), and every deck now renders progressively (first page before the full download). No image downsampling, so exhibit-slide charts are pixel-identical. Closes the "Compress issue PDFs" backlog item; future deck exports should run the same qpdf pass.

## [0.3.4.1] - 2026-07-09

### Changed
- Second Order landing page now presents Issue 06 as a single two-part issue instead of one featured issue plus a demoted companion. The feature panel gains an umbrella title ("AI and the Electricity Bill") over co-equal Part I ("The Wrong Kind of Scarcity") and Part II ("Who Pays for the Buildout") blocks, each with its own read button and companion deck, separated by a small rule. "Who Pays for the Buildout" is no longer listed under Recent issues (it now lives in the feature); the Entry-Level addendum returns as the third recent row.

## [0.3.4.0] - 2026-07-09

### Added
- Second Order Issue 06, "The Wrong Kind of Scarcity" (`/research/second-order-issue-06-the-wrong-kind-of-scarcity.html`), and its Part II companion, "Who Pays for the Buildout" (`/research/second-order-issue-06b-who-pays-for-the-buildout.html`), each with its companion deck. Both follow the established research-note template with exhibits embedded (8 and 4 respectively). Issue 06 argues the decade's residential electricity-price increase is delivery cost, not data centers; the companion prices the net load that will actually connect and traces the stranding risk to ratepayers under regulation and to equity and credit in the merchant world.
- New "Energy & grid" topic filter on the archive, and a "Part II" row treatment for two-part issues.

### Changed
- Second Order landing page now features Issue 06 and demotes Issue 05 into Recent issues.
- Second Order case study updated to reflect six issues shipped (the latest in two parts).
- House style for dollar figures is now the `$` form site-wide (e.g. `$635 billion`, `$14 to $37 a month`), matching Issue 02. Converted the spelled-out "N billion dollars" form in Issues 05 and 06, the sidebar, and the landing page. Generic word-uses ("per dollar", inflation-adjusted "2024 dollars") and cents are unchanged.

## [0.3.3.2] - 2026-07-05

### Removed
- Deleted `voice.md`. It was the Second Order research product's internal voice guide (report register, boxed segments, deck copy, chart notes), which belongs in the private `second-order` repo, not the public portfolio. The finished issues in `public/research/` and the Second Order case study are unchanged; only the production methodology moves. The guide is now canonical in `second-order/VOICE.md`, where the issue generator reads it. No application code referenced this file.

## [0.3.3.1] - 2026-07-03

### Fixed
- Redrew Exhibit 3 in Second Order Issue 05 (`/research/second-order-issue-05-memory-is-the-capex-constraint.html`). The Q2 2024 share markers were wrong: the SK Hynix row carried a stray second dot (a mislaid legend swatch that read as a data point), and the y-axis vendor labels ("SK Hynix", "Samsung") were clipped at the left edge. The chart now shows one dot per vendor, each centered on its bar, with a clean leader line to the "Q2 2024 share" label and comfortable left margin. Underlying data unchanged; styling matches the Exhibit 4 template.

## [0.3.3.0] - 2026-07-02

### Added
- Second Order Issue 05, "Memory Is the Capex Constraint" (`/research/second-order-issue-05-memory-is-the-capex-constraint.html`), with its companion deck, and the desk addendum "The Entry-Level Puzzle, Revisited" (`/research/second-order-addendum-the-entry-level-revisit.html`), a research addendum to Issue 03. Both follow the established research-note template with exhibits embedded.

### Changed
- Featured Issue 05 on the Second Order landing (`/research/second-order.html`) and added the addendum to Recent issues; extended the archive to seven pieces with Issue 05 under Capital & returns and a new "· Addendum" badge.
- Rebuilt all seven research notes from the current editorial source: refreshed the note body text for Issues 01-04 and the desk sidebar, kept the side-by-side exhibits throughout, and slightly widened the reading column (720px to 780px) so the charts have more room. Re-exported the Issue 01/02/03/sidebar decks; Issue 04's deck was unchanged.
- Updated the Second Order case study count to five issues, a desk sidebar, and a research addendum.
- Editorial voicing pass across all seven notes: removed recycled punchlines, drama clefts, and balanced-antithesis constructions in favor of plain analyst sentences with ordinary connectives, and rewrote every meta description (fixing two that broke the content attribute with raw quotes).
- Regenerated the Issue 01/02/05 and sidebar companion deck PDFs so their shared claim and standfirst lines carry the same voicing as the notes. Issue 03 and 04 decks were already clean and left unchanged.

## [0.3.2.0] - 2026-07-01

### Added
- Filterable Second Order archive at `/research/second-order-archive.html`: every issue and sidebar, newest first, with topic filter chips (Compute & policy, The economics, Work & labor, Capital & returns) and a live count. Vanilla JS, no dependencies.

### Changed
- Redesigned the Second Order landing (`/research/second-order.html`) into a publication front page instead of a chronological list. The latest issue is now a featured block (contained panel, dominant title, primary read action) over three recent issues and a "Browse the full archive" link to the new archive page. Built to scale as issues accumulate: the landing stays hero + recent, the archive holds the full history.
- Removed the earlier thematic-archive grouping (The AI economy, Work & labor, Compute & the stack) from the landing, which read as thin, confusing buckets at five pieces; topic grouping now lives as a filter on the archive page.
- Both new pages use the Second Order issue theme (navy ink, cobalt links, amber kickers, the letterspaced `SECOND ORDER` masthead) so they read as one publication with the article pages.

## [0.3.1.1] - 2026-07-01

### Changed
- Unified `voice.md` to the single strict research-note standard, byte-identical to the canonical Second Order `VOICE.md`. Removed the "kicker" allowance and the aphoristic-heading endorsement, added the explicit banned constructions (antithesis in any punctuation, soft reveals, crafted triads, two-group contrasts), and kept the we-voice, falsifiability, editing protocol, surface notes, and shipping checklist. One voice across the portfolio and the Second Order repo.

## [0.3.1.0] - 2026-06-30

### Added
- Second Order research notes: five debranded pieces published as standalone HTML under `/research/` — Issue 01 (From Doom Loop to Abundance Path), Issue 02 (The Wrong Denominator), Issue 03 (The Entry-Level Puzzle), Issue 04 (The Stack Splits), and a desk sidebar (The 7% Problem). Each carries an inline link to its companion deck.
- A Second Order landing page at `/research/second-order.html`: a featured latest issue over a thematic archive (The AI economy, Work & labor, Compute & the stack), linked from the case study. Issues carry previous/next navigation and a masthead link back to the index.
- Companion deck PDFs for all five pieces, converted from the source decks.
- `voice.md`: the research-writing standard for Second Order prose — plain declarative sentences, evidence inline, no engineered antithesis or punchlines — modeled on standard research-note convention and the Citadel Securities macro notes.

### Changed
- Moved standalone artifacts from `public/samples/` to `public/research/`; Issue 02 rewritten to its corrected version with new exhibits.
- Voice pass across all five pieces: removed engineered punchlines, antithesis (in any punctuation), and homerun conclusions in favor of stating each point with its data.
- Case study now links the research notes landing page and drops the "Razor Research" brand from the description.
- CLAUDE.md and README.md reference `public/research/` for standalone research artifacts.

## [0.3.0.1] - 2026-06-13

### Changed
- Plain-voice edit of the Second Order case study: removed engineered punchlines and antithesis ("the model is not the control; the procedure is", "does nothing / does everything", "X beats Y") in favor of stating each point plainly. Claim-first structure and every number kept.

## [0.3.0.0] - 2026-06-13

### Added
- Second Order case study at `/projects/second-order`: an agent pipeline that produces a weekly client research briefing end to end, every number verified against primary sources and every chart built from filed data. Written for both business readers and technical recruiters, and featured on the homepage.
- A sample of the finished product. The full "The Wrong Denominator" issue is hosted at `/samples/second-order-issue-02-the-wrong-denominator.html` and linked from the case study, framed with a site-themed header bar so the linked page ties back to the portfolio.

### Removed
- The Writing section (`/writing`, its index, and its lone entry). The Second Order work now lives in the case study, with the published issue linked as a sample.

### Changed
- Navigation, the homepage, and the sitemap no longer carry a Writing section.
- Restored the shared content-loader guard tests (required frontmatter, invalid YAML, unparseable date, path-shaped slug) against the projects loader, so those error paths stay covered after the writing tests were removed.

## [0.2.1.0] - 2026-06-12

### Changed
- Rewrote all six case studies in a claim-first style: conclusions stated up front, reasons enumerated with their numbers, no rhetorical setups or reversals. Threadbase shrank from roughly 1,900 to 1,350 words with every concrete figure kept.
- Tightened the Threadbase summary used in link previews and search results.

### Added
- Codified the case-study writing rules in CLAUDE.md (claim first, numbers over adjectives, no setup-and-reversal, length discipline) so future copy follows them.
- A content invariant test that fails the build if any case study body exceeds 1,400 prose words.

## [0.2.0.0] - 2026-06-10

### Added
- Writing section at /writing for research and commentary. Entries are MDX files in `content/writing/` with an optional category label and a link to a full PDF version.
- First entry: "The Wrong Denominator" (Second Order · Issue 02), with the full issue PDF.
- Test suite (vitest, 24 tests) covering the content loaders, error paths, date handling, sitemap, and writing routes, plus a CI workflow that runs tests and the production build.

### Changed
- Redesigned the site from the terminal-dark theme to a paper-and-ink editorial look: warm paper background, ink text, navy links, rust section labels, sans-serif for reading with monospace reserved for code.
- Replaced terminal copy artifacts (shell prompts, `-->` arrows, `//` comments) with plain labels throughout.
- Social share image matches the new design, and project and writing pages now carry their own OpenGraph and Twitter metadata.
- Sitemap reports each entry's real date instead of stamping every URL with the build date.
- Standardized on pnpm (single lockfile, `packageManager` pinned) and consolidated the two content loaders into one shared module.

### Fixed
- Dates no longer render one day early in timezones west of UTC.
- Muted link text meets WCAG AA contrast on the new light background.
- Keyboard focus stays visible in Windows forced-colors mode, and the scrollbar is visible on the light theme.
- A content file with an unparseable date or an unsafe PDF link now fails the build naming the file, instead of shipping a broken page.
