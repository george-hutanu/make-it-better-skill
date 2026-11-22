# Playbook: web and landing pages

Read this for type `web`: a public page, a landing page, a pricing page, or any page whose job is to get a visitor to act. Expert tools (admin panels) are type `panel`, not this one.

Contents:
1. When this applies
2. Look: the page's rules, capture matrix, first viewport, audiences, speed baseline, page checks
3. Moves
4. Limits
5. Proof
6. Sources

## 1. When this applies

- The target is a web page that people reach from outside the product: a landing page, a public page, a pricing page, a sign-up or install page.
- You see it in a browser at fixed widths, phone first. Reason: attention sits at the top (57% of viewing time above the fold and 74% in the first two screenfuls, NN/g, measured on a 1920x1080 desktop), and the first 10 seconds decide whether people stay (NN/g).
- The goal is the one primary action per audience. If the page has no action (a brand or info page), say so and use clarity or look as the goal. Never invent a conversion metric.
- A change that also moves copy, motion or speed keeps this playbook and adds the checks of those types.

## 2. Look

### 2.1 Read the page's rules first

- Open the page's spec and read its Decisions, Out of scope and Rules sections, the project's open questions and its CLAUDE.md or AGENTS.md. Write each constraint as one line in RULES.md.
- A candidate that reverses a decision, touches an open question or adds something out of scope is built only as a prototype in the project's mockup tool, with one yes or no question to the owner about that rule. Never ask which design. Reason: the owner decides rules, and the skill picks designs.
- If the project's rules say the web follows the apps (or the HIG), run the HIG check for each control you change and name the app twin of each behaviour. The project file says whether this applies.

### 2.2 Capture matrix

The shared capture rules apply: pinned data and clock, two captures and the stillness check, file names `<screen-id>-<state>-<theme>-<size>.png` in `before/`. Measure a production build, never a dev server. Run it on a free port, never on a port another session or the owner uses.

| Axis | Capture |
|---|---|
| Widths | 390x844, 768x1024 and 1440x900 CSS px (house rule), plus the project's QA widths (the project file lists them). |
| First viewport | 375x667 (short phone), 390x844, 768x1024 and 1440x900 (house rule): the first viewport alone, no scrolling. Judge the phone first. |
| Full page | 375 and 1440 px (house rule). |
| Themes | Light and dark. |
| Text and reflow | 200% zoom and 320 CSS px reflow on the main state (WCAG 1.4.4, 1.4.10). |
| States | Every state the change touches, from: ideal, empty, partial, loading, error, plus the project's own states. Offline only where the page has an offline state. |
| Stress | Real strings from the string file (never lorem ipsum, English placeholders or invented figures), the longest real values, and a capital with diacritics at the top of a title. |

Minimum by size:
- Small: the touched state in both themes at 390 and 1440 px.
- Medium and Large: every state of the page in both themes at 390 px, plus the main state at the other widths, at 200% zoom and at 320 px reflow.
- Write each state you cannot reach, with the reason.

How to capture:
- Save captures with a script that sets the viewport and the device scale, for example craft's shoot.mjs: `node ~/.claude/skills/craft/scripts/shoot.mjs <url or file> <run>/look/shot --widths 390,1440 --height 844 --scale 2`, then `mv` each `w<width>.png` to its name in `before/`. It worked in the dry run. Never use headless Chrome's `--screenshot` flag: at a 390 px window it draws the desktop layout.
- shoot.mjs has no dark option. Capture dark through the page's own theme switch, or write the dark cell as not reached, with the reason.
- The chrome-devtools MCP is for measuring and for dark checks, not for saving captures: `take_screenshot` refuses a path outside the project. Its `emulate` replaces every setting on each call, so pass the viewport and the colour scheme in one call, for example viewport `390x844x3,mobile,touch` with colorScheme `dark`. Reason: a second call silently resets the first.
- When a tool refuses a path, save into the session scratchpad and `cp` into the run folder. If that is refused too, write the cell as not reached. Never save captures into the repository.
- Never run a project script that writes captures into a tracked folder. Copy the logic or write to the work folder.
- Reach states with fixtures or the project's stand-in API, never by writing data on shared staging. Make errors and offline with the project's fault proxy, never the Mac's network.

### 2.3 First viewport

From the first phone viewport alone, answer in one line each:
1. What is this?
2. Who is it for?
3. What do I get?
4. What do I do next, and is it one obvious control?
5. Why should I believe it?

- Write "missing" when the viewport does not answer.
- Before building, write the intended answers for the after and freeze them in HYPOTHESIS.md part 1. Reason: answers written after the build fit the build.
- The bold change fixes at least 1 "missing" and turns no other answer into "missing" (house rule).

### 2.4 Audiences

Fill this table for the page:

| Audience | Goal on this page | Control that serves it | First phone viewport or below |
|---|---|---|---|

- An audience with no control, or with its control below the first phone viewport, is a top candidate.
- If the spec blocks that audience's action, route it as a prototype plus a yes or no question (section 2.1).
- One prominent filled button per view, two at most (HIG Buttons). Others are secondary.
- The label names the result. Never a vague "Learn more" in the UI language.

### 2.5 Speed baseline

Bold heroes (big images, video, new fonts) are the most likely to hurt LCP and CLS, so measure before you change anything.

- Same settings before and after, set in one chrome-devtools `emulate` call: viewport `390x844x3,mobile,touch`, networkConditions "Slow 4G", cpuThrottlingRate 4 (house rule). Cold cache.
- 5 runs locally, 3 at most on shared staging; report the median (house rule).
- Read LCP, CLS and the LCP element from `performance_start_trace` and `performance_analyze_insight`, and record transfer size and TBT.
- Do not use `lighthouse_audit` for speed: it excludes performance. Use it for accessibility, SEO and best practices only, at most 3 runs per page on shared staging (house rule).
- Do not download the Lighthouse CLI; running it through `npx` is a download.
- A load run cannot measure INP. To measure the main action, trace a real click, from input to next paint. TBT is the lab stand-in.
- Core Web Vitals thresholds are field values at the 75th percentile. Call every number you measure "lab".
- Write each number into metrics.json with its command and time.

### 2.6 Page checks

Run these in the page, before and after, and record the results:
- No horizontal scroll: `document.documentElement.scrollWidth <= innerWidth` at every width.
- Hit boxes of buttons, inputs and stand-alone links on touch layouts are at least 24x24 CSS px (WCAG 2.5.8), or 44x44 px when the project rule says so (the project file says). Inline text links and recorded exceptions are exempt.
- Input font size is at least 16 px. Reason: developer reports say smaller inputs make iOS Safari zoom on focus. No official WebKit source exists, so this is a warning, not a gate.
- Tab presses to reach the primary action. Record the count; the after may not need more (house rule). Reason: a fixed count would push you to delete navigation.
- axe-core violations, through the project's accessibility test when it has one (light and dark; note which browsers run the reflow test).
- SEO baseline: a unique title and meta description; `lang` set; link text that says where it goes; alt text on content images; the same content on the phone layout as on desktop (mobile-first indexing); the heading structure the spec requires (Google sets no number of h1).

## 3. Moves

Bold on a landing page changes what the first viewport says or where the main path goes. Use one of these moves, or say in one line why your idea beats all of them.

- Rewrite the hero around the outcome and the audience, not the product's features.
- Show the real product: a real app screen or page, never grey boxes or abstract feature lines.
- Give each audience its own entry, each with one primary action and one line of value.
- Cut to the one path that matters, and remove what competes with it.
- Move the main action into the first phone viewport.
- App install path, when the page sells an app and the apps are live: the iOS Smart App Banner (`<meta name="apple-itunes-app" content="app-id=<App Store ID>">`), or a small banner or store button in the first phone viewport, never a full-screen dialog (Google Search: intrusive interstitials). If the apps are not published, or the spec says no store links yet, add no links; record a launch follow-up and pick another candidate.
- Make it faster, when the speed baseline is the weak spot. Vodafone's A/B test paired 31% better LCP with 8% more sales (web.dev case study); treat it as a prior, never a prediction.

Not bold alone: colour, radius, shadow or font swaps, spacing, added animation, added sections. An added section removes one of the same weight, or you show the reading load does not rise.

## 4. Limits

- Spec rules win. A change that reverses a decision or touches an open question is a prototype plus one yes or no question (section 2.1).
- Never change robots, `noindex` or indexing settings. A `noindex` result on staging is expected, not a finding.
- Never add structured-data ratings without real ones.
- Missing share tags (og:title, og:type, og:image, og:url, og:image:alt) are a follow-up, not the bold change.
- No new third-party request (scripts, images, fonts, embeds) unless the project already allows it (house rule). Reason: each one costs speed and privacy, and many projects forbid them outright.
- Never add analytics, events, cookies, IDs, flags or A/B tests to measure the change. Measurement goes to the owner as a written proposal.
- A new LCP image gets width and height (or aspect-ratio) and `fetchpriority="high"`, and is never lazy-loaded (web.dev Optimize LCP).
- Never change a price, a trial length or what a plan includes. Those are business decisions; propose them with evidence.

## 5. Proof

Proof format shown to the owner:
- A slider compare per pair, plus an above-the-fold crop of the first phone viewport, 780 px wide WebP at quality 82, 300 KB at most each (house rule), with Light and Dark tabs.
- The first-viewport answers before and after, next to the frozen intended answers.
- The audiences table before and after.
- A speed table (Measured): median LCP, CLS, TBT and transfer size before and after, with the run count and the command, labelled "lab".

Gates (all pass or fail):
- Speed budget (do no harm): LCP 2.5 s or less, CLS 0.1 or less (web.dev Web Vitals); and against the before, LCP no more than 10% worse, CLS up by no more than 0.02, TBT up by no more than 50 ms, transfer up by no more than 100 KB (house rule).
- If the main action was traced, its input-to-next-paint stays under 200 ms (web.dev INP).
- No new third-party request (house rule).
- SEO no-regression: every item of the SEO baseline in section 2.6 holds.
- Page checks: no horizontal scroll at any width; hit boxes at or above the floor; Tab presses not higher than before; zero new axe-core violations; reflow at 320 px and 200% zoom without lost content or action (WCAG 1.4.10, 1.4.4).
- Contrast: 4.5:1 for text, 3:1 for marks (WCAG 1.4.3, 1.4.11). Accessibility failure counts may not rise.
- The first viewport: at least 1 "missing" fixed, and no new "missing" (house rule).
- No new bans tells.

Proxy tests:
- Five-second test on the first phone viewport: 3 readers per version on Small, 5 on Medium and Large; pass when the after's total is higher and it is lower on no question (house rule).
- First-click on the primary action for each audience: 5 trials per version on Small (pass at 4 of 5), 10 on Medium and Large (pass at 8 of 10), and not lower than the before (house rule).
- Steps from landing to the primary action (for example to the install), before and after.

Claim tags: a lab number before and after with its command is MEASURED, an agent test score is PROXY, a business effect is HYPOTHESIS. Never write a lift you did not measure in a controlled test with a fixed sample size. Write "expected to raise <metric> because <evidence>", and name where the metric would be read after release. Label every agent test "agent test, not user research".

## 6. Sources

Sources:

When this applies and Look:
- https://www.nngroup.com/articles/scrolling-and-attention/
- https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/
- https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- https://developer.apple.com/design/human-interface-guidelines/buttons
- https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/
- https://web.dev/articles/vitals
- https://web.dev/articles/lcp
- https://web.dev/articles/inp
- https://web.dev/articles/cls
- https://web.dev/articles/lab-and-field-data-differences
- https://github.com/GoogleChrome/lighthouse/blob/main/docs/variability.md
- https://github.com/GoogleChrome/lighthouse/blob/main/readme.md
- https://weblog.west-wind.com/posts/2023/Apr/17/Preventing-iOS-Textbox-Auto-Zooming-and-ViewPort-Sizing (secondary)
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing

Moves:
- https://developer.apple.com/tutorials/data/documentation/webkit/promoting-apps-with-smart-app-banners.json
- https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials
- https://web.dev/case-studies/vodafone

Limits:
- https://developers.google.com/search/docs/appearance/structured-data/software-app
- https://ogp.me/
- https://web.dev/articles/optimize-lcp
- https://web.dev/articles/optimize-cls

Proof:
- https://web.dev/articles/vitals
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- https://www.evanmiller.org/how-not-to-run-an-ab-test.html
- https://www.nngroup.com/articles/synthetic-users/
