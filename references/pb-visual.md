# Playbook: visual design

Read this file when the target's type is `visual`, or when the picked change alters how an app screen, web page or panel looks. It says where a bold visual change may live, how to diagnose with measurements, which gates every after must pass, and when to hand the work to /craft or /create-ad.

Contents:
1. When this applies
2. Look: read the system, capture, diagnose
3. Moves: where boldness lives, the ladder, cheap renders
4. Limits: tokens, type, colour, space, materials, real content
5. Proof: gates, rubric, HIG checklist, first impression, bold check
6. Hand-off to /craft and /create-ad
7. Sources

---

## 1. When this applies

- Type `visual`: a mock, a design file, a screen's look, a set of scenes or images, or a visual asset with a before. You judge the render at its delivery sizes, never the source. Reason: the source never shows what a viewer sees.
- Any other type whose picked change alters the look (an app screen, a web page, a panel) also runs the gates and the rubric in section 5.
- The goal is look and feel, judged by the rubric in section 5. If the target is not a growth surface, say so and never invent a conversion metric for it. Reason: an invented metric turns a look change into a fake growth claim.
- Hand off instead of running a pass when the target needs a logo, an illustration, a whole-page redesign or a new ad (section 6). Reason: /craft and /create-ad own those builds and their own quality bars.

## 2. Look: read the system, capture, diagnose

### Read the system first
- Find the design source of truth: token files, the design-system doc and approved drawings. The project file names them and their order of authority. When the project names none, use this order: the story's acceptance text and screen list, then the design-system doc and tokens, then the drawing. Tokens beat a drawing. Reason: a drawing is a moment in time; tokens are what code uses.
- Read the HIG page for every component on screen as JSON: `curl -s https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<slug>.json`. The text is in `primaryContentSections`. Quote the sentence you rely on. If the JSON has no text, do not cite the HIG for that point. Correct slugs: `apple-in-app-purchase`, and `materials` for Liquid Glass (`liquid-glass` returns 404).
- Write a system card of at most 12 lines (house rule): type scale (size, line height, weight per role), spacing scale, colours by role, radii, the one main action style, platform rules and explicit bans.
- When a generic rule (a slop list, a frontend-design article) conflicts with the project's design system or the platform guidelines, the project wins. Write the conflict on the card. Reason: generic lists ban things that are correct on Apple surfaces, such as the system font.

### Capture matrix
Capture before you touch anything, and capture the after the same way, file by file. Name files `<screen-id>-<state>-<theme>-<size>.png`. Keep the PNG originals for diffing and publish downscaled copies.
- iOS: the project's primary simulator at native size, plus the smallest supported phone (iPhone SE 3rd generation, 375x667 pt). Light and dark. Default text size and AX5. Use your own simulator by UDID, never `booted`.
  - Pin the status bar: `xcrun simctl status_bar <udid> override --time 9:41 --batteryState charged --batteryLevel 100 --wifiBars 3 --cellularBars 4`.
  - Largest text: `xcrun simctl ui <udid> content_size accessibility-extra-extra-extra-large`, read it back, and restore `large` after.
- Android: your own emulator (a Pixel 7 class device at 1080x2400 px unless the project file names another), font scale 1.0 and 2.0, light and dark, demo mode. Never an emulator the owner or another session holds.
- iPhone Duo: closed, half_open at 130 degrees and open (`set_posture`), only when a simulator for it exists.
- Web page or panel: 390, 768 and 1440 CSS px, plus 375x667 for a short phone, 2560 for panels, 320 px reflow and 200% zoom. Light and dark. The DevTools `emulate` call replaces every setting each time, so pass the viewport and colour scheme in one call (`390x844x3,mobile,touch`).
- States: every state the change touches, from ideal, empty (first use), partial, loading, error and offline (apps only), plus the project's own states. Minimum: the touched states x 2 themes at one size, plus the main state at the other sizes and at the largest text. Write any state you cannot reach, with the reason.
- Mockups render at the project's mockup size. Never pixel-diff a mockup against a device shot. Reason: different scale and fonts make every pixel differ.
- Reach states with existing fixtures or stand-in APIs, never by writing data on shared staging. Do not write new tests just to look.
- Before publishing a pair, diff it: the QA skill's `pxdiff.py before.png after.png --allow x,y,w,h` (used by path when the project has it), or `scripts/png.mjs` as the fallback. Differences outside the changed region mean the states differ, so recapture. For a shared component, token or string, also capture and diff every screen that uses it (mask the clock). Any unexplained difference outside the intended screens fails the run.

### Diagnose with lens C tools
Write the results into AUDIT.md as the before column.
- Blur test: `ffmpeg -v error -y -i before.png -vf "gblur=sigma=12" blur.png`, with sigma about 1% of the width. Write what reads 1st, 2nd and 3rd, and what should, by the project's hierarchy rule.
- Grayscale: `ffmpeg -v error -y -i before.png -vf "hue=s=0" gray.png`. Every state must still read without colour.
- Counts in the first viewport: type sizes, weights, distinct colours, distinct left edges, elements.
- Off-system values, with the QA skill's tools used by path when the project has them. Web: `web-probe.js` kinds off-scale, off-type, off-radius, color-off-token and off-grid. Apps: `frames.py <dump>` on a view-hierarchy dump for gaps and OFFGRID; `ruler.py <shot> --row/--col/--at --tokens` to name colour runs (it reads one line or point at a time).
- Contrast of each text box: `contrast.mjs shot.png --box x,y,w,h`.
- AI tells present, from the shared ban list.
- Then write one sentence: "The biggest problem is X, measured as Y." The change targets that sentence.
- List 3 strengths to keep (house rule), each with its evidence file: what a user would miss. The change keeps them all or names the one it trades. Reason: bold changes destroy strengths nobody wrote down.
- Park ideas you notice while looking, unjudged, until the problems are written. Reason: an early idea bends the diagnosis to fit it.

### References for a visual target
Gather them after ranking, aimed at the top problems: 0 to 3 on Small, 6 to 9 on Medium and Large.
- Mix 2 to 4 direct competitors with best-in-class products from any industry that solve the same job. Save each with one line: which problem it solves better, and how.
- For an app screen, take at least 3 from current Apple Design Award winners or finalists, or Apple's own apps on the current OS. From the screenshots, write what is custom (content, palette, data visualisation, motion) and what stays standard (bars, back, sheets, controls). Copy the split, not the look.
- Mobbin only with an existing signed-in session; flows need a paid plan, and you never create an account. Installing a competitor app is a download, so ask first.
- Searches never include the project's or the owner's name. Reason: privacy.
- Anchor the judges with 3 to 6 anchor images (house rule) labelled as the quality bar: renders of the project's approved drawings plus outside references for the same kind of screen. Each judge names the element and value behind every point. Reason: judges without examples give generic critique (UICrit reports a 55% gain from few-shot and visual prompting).

Sources:
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/accessibility.json
- https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications
- https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo
- https://developer.android.com/about/versions/14/features
- https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/
- https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
- https://claude.com/blog/improving-frontend-design-through-skills
- https://arxiv.org/abs/2407.08850
- https://developer.apple.com/design/awards/
- https://www.nngroup.com/articles/competitive-usability-evaluations/
- https://www.nngroup.com/articles/ux-expert-reviews/
- https://mobbin.com/

## 3. Moves: where boldness lives, the ladder, cheap renders

### Content layer and functional layer
- The content layer may change boldly:
  - hierarchy and scale, with one dominant element per screen;
  - what the screen leads with;
  - the size, weight and placement of the key number or message;
  - brand colour inside content that scrolls under the controls;
  - imagery, illustration and data visualisation;
  - copy;
  - empty, error and success states;
  - section order;
  - one defining moment of motion or haptics tied to a real event.
- The functional layer changes only through an owner-approved spec:
  - tab bar or dock position, count or behaviour;
  - back controls and the system back gesture;
  - standard sheets, alerts, menus, pickers and segmented controls;
  - bar materials and the scroll edge effect;
  - system gestures and Dynamic Type behaviour;
  - where controls sit.
- Reason: HIG Branding says to express a brand "with familiar components" and to consider moving brand colour into the content layer. Websites low in visual complexity and high in prototypicality are rated most appealing (Tuch et al. 2012, websites only), so boldness that breaks convention costs appeal.
- House heuristic, not Apple's: if a first-time user could not find Back, the tabs or the main action within about 2 s, the change is in the wrong layer.

### The ladder
Take the highest-impact move from the lowest rung that can carry it.
1. Re-weight. Make the one thing that matters much bigger, heavier or more central, and turn everything else down. Existing tokens only. Fits when the diagnosis says the eye lands on the wrong thing first.
2. Recompose. Remove, merge, reorder or regroup whole groups; move the main action to where the eye lands; cut a step. Fits when the screen is crowded or the main action sits low.
3. Reuse. Put an existing design-system part in a new place. Fits when another screen already solves the same problem well.
4. Extend. A new part or token, or a change to an existing shared token or component. Proposal only: the design-system page change plus a mock in both themes, through the project's design-system process, never screen code. Never ship rung 4 alone. If the best idea needs rung 4, ship the best rung 1 to 3 change and attach the rung-4 idea as a mock proposal.

- Never the bold move: gradients, glows, shadows, cards, blurred blobs, new accent colours, new fonts, emoji, new badge styles. Reason: these are the model's defaults, and they read as AI-made.
- On daily expert tools, keep every learned control. Bold there means fewer steps or a clearer state, not a new layout. Reason: moving a learned control costs every user a habit.
- A one-value change (one colour, one gap) is allowed only to fix a gate failure. Label it "fix", not "bold".

### Cheap renders
- Render the finalists cheaply: 2 on Small, 3 on Medium and Large. Each sits on a different rung or idea, and at least one is subtractive (it removes or merges elements and lowers the element count). Reason: the first idea is rarely the best, and subtraction is the move agents skip.
- Each render gets one line: "Changes <element> from <value> to <value>; why it fixes <diagnosis>." No vague words.
- Build renders as HTML mocks with the project's mockup tool, output to the work folder, with the before mocked the same way so judges compare mock with mock.
- The judges pick; never ask the owner which. Only the winner is built for real. Keep the others as the record.

Sources:
- https://developer.apple.com/design/human-interface-guidelines/branding
- https://developer.apple.com/design/human-interface-guidelines/materials
- https://research.google/pubs/pub38315/
- https://www.nngroup.com/articles/radical-incremental-redesign/
- https://www.nngroup.com/videos/jakobs-law-internet-ux/
- https://developer.apple.com/videos/play/wwdc2025/356/

## 4. Limits: tokens, type, colour, space, materials, real content

Check these on every render and again on the build.

### Tokens
- Colours always come from tokens. Grep the diff for hex, `rgba(` and raw colour constructors; any hit outside the token files fails. Reason: one raw colour breaks dark mode and the contrast list.
- Other raw values: run the project's raw-value searches on the changed files only and compare counts with the before. The count may not rise. Every new hit is a token or is justified in PROOF.md with its spec line (for example a drawn scene's geometry or a 44 pt frame). Reason: valid literals already exist, so a zero-hit rule on whole files would block every change.
- With no project searches, grep for hex, `rgb(`, raw px, rem and pt, Swift `.padding(<number>)` and `.font(.system(size:))`, and Kotlin `<number>.dp` and `.sp`. A generic `\d+(px|pt|dp|sp)` regex misses Kotlin `16.dp`.
- Pixels: web-probe.js reports 0 off-scale, off-type, off-radius and color-off-token in the changed area. Apps: `ruler.py --tokens` names a token for every flat colour, and `frames.py` reports no OFFGRID edge.
- A new colour pair joins the project's contrast list in the same change, and the token test passes.
- Never change a token's value to make one screen look better; change which token the screen uses. Reason: a token change repaints every screen that uses it.

### Type
- No new family. Display or brand type only for headlines and the one key number.
- No new size or weight. The count in the viewport may not rise unless the diagnosis says the hierarchy is too flat. Every text uses a type token.
- Adjacent levels differ clearly: about 1.25x in size or one weight step of 200 (house rule).
- No Ultralight, Thin or Light weights. No text under 11 pt (HIG Typography). Body follows the project's approved scale; the HIG 17 pt body is a default, not a floor.
- Tracking only as the token sets it; the system font tracks by size at runtime.
- Three or more lines: no tight leading. Web body: 45 to 90 characters per line (Practical Typography).
- The hierarchy holds at the largest text size.
- If a font is added or swapped, run the project's glyph check and render every accented letter of the UI language, upper and lower case, at hero size. Reason: a missing glyph falls back to another font mid-word.

### Colour
- Every colour in the changed area has one named job: area, main action, chosen, status or link. No decorative colour.
- One accent per view. Mark the main action by colouring its background; do not colour the backgrounds of several controls (HIG Color).
- State never by colour alone: the grayscale shot still shows every state.
- A new colour is a token with light and dark values.
- Measure each pair in light and dark, each with and without Increase Contrast, and once with Bold Text, Increase Contrast and Reduce Transparency all on (Apple's Sufficient Contrast criteria). Aim for 7:1 on small text in custom colours (house rule).
- Text over a gradient, photo or translucent material passes on its lightest and its darkest ground. With Reduce Transparency the ground is opaque.
- iOS: `xcrun simctl ui <udid> increase_contrast enabled`. Reduce Transparency has no simctl option; set it in Settings > Accessibility. Web: `prefers-color-scheme` and `prefers-contrast: more`; `prefers-reduced-transparency` is experimental, so test it where available.
- If the project has no increased-contrast tokens, give light and dark values with measured pairs, do not invent a token system, and log the gap for the owner.
- "Prefer system colours" applies only where a project has no tokens.

### Space
- Every gap is a spacing token or a named size from the design system. Every edge sits on a whole device pixel.
- The gap inside a group is at least 1.5x smaller than the gap between groups (house rule).
- No more distinct left edges than before, unless the change is about grouping. Text is left-aligned unless the design system says otherwise.
- Tension: at least one element is clearly larger than everything else.
- Equal gaps in a repeated list differ by 0 px.

### Materials (anything that floats)
- No Liquid Glass in the content layer (rows, cards, heroes). Standard materials there only where the design system allows. Exception: sliders and toggles take on glass only while in use.
- At most one tinted glass control per view, normally the primary action, with colour on its background.
- Clear glass only over photos or video; over bright media consider a 35% dimming layer (HIG Materials).
- No new background, border or shadow on bars. The scroll edge effect only where content scrolls under floating UI, one per view.
- Shapes nest concentrically: inner radius = outer radius minus padding; a capsule's radius is half its height.

### Real content and large text
- Use real strings from the project's string source, shown through the product. No lorem ipsum, no placeholders in another language, no invented figures. Reason: bold layouts often work only with the short demo string the agent typed.
- Stress set: the longest real name and title; a capital with accents at the top of a title or label; a 3-digit hero number; the empty state; the largest accessibility text in dark mode; every slot at its longest realistic value.
- Pass: nothing clips, truncates without a way to read it, overlaps or changes hierarchy (check 4x crops and `frames.py --overlaps`). Accents and ascenders are not cut (Apple's Larger Text criteria).
- Number styles whose line height equals their size can clip at large sizes; check them.
- At every size, side-by-side pairs stack, every control meets the floor and can be reached by scrolling, and the main action is not under the keyboard or the tab bar.
- If the project has an automated audit at the largest text size, run it and note what it covers. A changed sheet, alert or pushed screen outside its coverage needs its own audit call.

Sources:
- https://developer.apple.com/design/human-interface-guidelines/typography
- https://developer.apple.com/design/human-interface-guidelines/color
- https://developer.apple.com/design/human-interface-guidelines/dark-mode
- https://developer.apple.com/design/human-interface-guidelines/layout
- https://developer.apple.com/design/human-interface-guidelines/materials
- https://developer.apple.com/design/human-interface-guidelines/scroll-views
- https://developer.apple.com/help/app-store-connect/manage-app-accessibility/sufficient-contrast-evaluation-criteria
- https://developer.apple.com/help/app-store-connect/manage-app-accessibility/larger-text-evaluation-criteria
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency
- https://practicaltypography.com/line-length.html
- https://developer.apple.com/videos/play/wwdc2025/356/

## 5. Proof: gates, rubric, HIG checklist, first impression, bold check

### Gates
All must pass on the after; any failure blocks adoption. Record the measured values before and after. A value that was only looked at is marked UNMEASURED and blocks adoption.
- 0 off-token colours, sizes, radii or spacings in the changed area (section 4).
- Contrast at least 4.5:1 for text, and 3:1 for marks, icons, control edges and the focus ring (WCAG 1.4.11), in light and dark.
- Targets: 44x44 pt on iOS, 48x48 dp on Android, 24x24 CSS px on the web (WCAG 2.5.8), or 44 when the project rule says so. About 12 pt of space around controls with a bezel and 24 pt around those without (HIG).
- No text under 11 pt (HIG Typography). No Ultralight, Thin or Light weights.
- No clipping, overlap or new ellipsis at the largest text size (AX5, font scale 2.0, 200% zoom and 320 px reflow).
- At most one or two prominent buttons per view (HIG Buttons), or fewer when the design system says so. No primary style on a destructive action.
- 0 new AI tells, and the platform and design-system rules held.

### Rubric
Judges score each line from 0 to 10, where 10 is as good as the best anchor and 7 is competent but forgettable. A judge's score is the mean of its lines.
- The 7 lines of /craft's critic (`~/.claude/skills/craft/references/critic.md`), reused unchanged so scores stay comparable: hierarchy; composition and spacing; typography; colour and light; craft and detail at 100% zoom; originality; fit to brief.
- Goal faster: does the after get the user to the main action or answer sooner?
- Inclusive use: can a person at AX5, with VoiceOver, with Reduce Motion or with one thumb finish the main task as easily as before?
- Platform fit: does it follow the platform guidelines and the design system?
- Give the judges the gate table for both versions. A failed gate overrides any score. The after passes every gate and wins the blind pairwise judging; the rubric explains why.

### HIG principles as a checklist
- The principles are Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft and Delight. They are a checklist for the judges, not a second score.
- The judge quotes the principle behind each low rubric score and names the one emotion the change targets.
- Agency, Responsibility, Familiarity and Flexibility may not get worse than before.
- Decoration with no task gain earns no Delight. The HIG says not to mistake delight for decoration.

### First impression
- Before anyone answers, write and freeze the expected answers: what is this, who is it for, the one thing to do next.
- Fresh read-only readers get only the first-viewport PNG at the primary phone size, once, plus a 25% downscale (`ffmpeg -i in.png -vf scale=iw/4:-1 thumb.png`) for the thumbnail read. Use the readers per version that the size sets. Ask in the product's UI language: what is it, who is it for, what would you get, what would you tap first (give x,y), what would make you leave.
- Score 1 per correct answer against the frozen answers; the first tap scores 1 inside the primary control's box. The after passes when its total is higher and it is lower on no question.
- A wrong answer to "what is this" or "what would you tap" on the after blocks adoption, whatever the rubric says.
- Label it "agent test, not user research". Never quote agent answers as proof that users are confused.
- Human context only, never a pass bar: Lindgaard et al. 2006 found appeal judged in 50 ms; first-click research credited to Bailey and Wolfson reports 87% task success after a right first click against 46%, from secondary sources.

### Bold check
Run it at step 4 on the picked render with the pick fixes applied. Try (b) and (c) first, which need no helper; use (a) only when neither applies. The change is bold if at least one holds:
- (b) taps or steps to the goal fall by at least 1;
- (c) at 25% size, the blur test's 1st or 2nd element becomes the element the diagnosis named;
- (a) a fresh agent shown both versions, labelled 1 and 2, names the change.
- Also, the element count and the type-size count did not rise, unless the diagnosis was "too sparse".
- For information only: `pxdiff.py before.png after.png --thr 0` on the first viewport, with the changed percent and its box. A 10% change is a rough sign of a visible move, never a gate.
- Also for information, never a gate: element count, type sizes and distinct colours, before and after.

Sources:
- https://developer.apple.com/design/human-interface-guidelines/accessibility
- https://developer.apple.com/design/human-interface-guidelines/buttons
- https://developer.apple.com/design/human-interface-guidelines/design-principles
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
- https://developer.android.com/guide/topics/ui/accessibility/apps
- https://aupsy.uni-wuppertal.de/en/instrumente/visawi/
- https://www.nngroup.com/articles/ten-usability-heuristics/
- https://api.crossref.org/works/10.1080%2F01449290500330448 (Lindgaard 2006; the publisher page returns 403)
- https://www.lyssna.com/guides/first-click-testing-guide/
- https://measuringu.com/first-click/
- https://www.lyssna.com/guides/five-second-testing/
- https://www.nngroup.com/articles/synthetic-users/

## 6. Hand-off to /craft and /create-ad

Only you, the lead, call a sibling skill, and only at these points; helpers never do. Check that the sibling exists with `ls ~/.claude/skills/<name>` (and the project's `.claude/skills/`). If it is missing, say "sibling missing" instead of guessing.

### When to hand off to /craft
- The target needs a logo, an illustration, a set of illustrations redrawn as one system, or a whole-page visual redesign. Reason: /craft runs a reference-led loop with its own critics and quality bar, which a one-change run cannot match.
- What you contribute: the diagnosis, the evidence and the one bold idea. Then stop. Write `handoff.md` in the work folder, end the run with the outcome `PROPOSED`, and give the next step as `/craft <path to handoff.md>`.
- The brief pre-answers the questions /craft asks once at intake, so it can work alone:
  - what it is, the medium, the sizes and where it will be shown;
  - who it is for, and the one message or action;
  - the references (paths and one line each) and the brand's colours, fonts and logo (paths);
  - the bar and the budget, or "use the defaults";
  - "run alone: the critics pick the direction";
  - the diagnosis sentence, the evidence paths and the 3 strengths to keep;
  - the one bold idea, the must-not-break list, and the project's design-system and platform rules that bind it.

### Borrowing from /craft inside a run
- Reuse by path, never copy: `anti-patterns.md` as part of the ban list, and the 7 rubric lines of `critic.md` (section 5). Fixes name an element and a value, never "make it pop".
- Do not run craft's intake, its three-direction loop, its 9.0 bar or its critic-count rule inside a run. Reason: this skill's blind pairwise judges and win rule decide; two standards in one run conflict.
- When the target already has `craft/<slug>/ROUNDS.md`, append one line there: `## Round N (/make-it-better): <idea>, <verdict>, <work folder path>`. Everything else stays in the work folder.
- A new asset with no before is scored against the references alone. A bold version that loses to the current main is saved as `alt-<n>/` and stays an alternative.

### Video ads and reels (`ads/<slug>/`)
- Making a new ad is /create-ad's job: hand off with the next step `/create-ad <description>`.
- Improving an existing ad follows create-ad's order. Read its `rules.md` first.
  - A change that keeps the approved shots (timing, type, end card, colour) edits the ad's source. If a generator script writes `composition.html`, edit the generator, because the generator overwrites any direct edit; the project file names it.
  - Then re-render with ad-build and pass ad-review. If `audio/` exists, rerun ad-sound, because any change to the animation after sound breaks the sync. Then run ad-export.
  - A change that adds, removes or reorders shots edits `storyboard.md`, sets its status back to draft and stops for the owner's approval. Reason: create-ad never builds from a draft storyboard.
- Every new claim must already be in `brief.md` under Facts. With no `brief.md`, a new claim is a question for the owner.
- Text stays inside the central 1080x1420 safe zone of a 9:16 frame (create-ad's rules). Files in `final/` come only from ad-export or the generator.
- Accessibility for ads: text contrast and size read on a phone, the safe zone, at most 3 flashes in any 1 s (WCAG 2.3.1), captions for speech, and no meaning in colour alone.

Sources:
- https://www.w3.org/TR/WCAG22/
- https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html

## 7. Sources

Section sources sit at the end of each section. These apply to the whole file:
- https://developer.apple.com/design/human-interface-guidelines
- https://developer.apple.com/design/whats-new/
- https://kgajos.seas.harvard.edu/papers/reinecke13aesthetics.pdf (colourfulness and complexity, with demographics, explain about 48% of first-impression appeal; high complexity gives the largest drop)
- https://www.refactoringui.com/ (UNVERIFIED: the book was not opened)
