# Build

Read this file at step 4, to write the change card and run the build-or-propose checklist, and again at step 7, to build after the owner's go. The project's own flow, named in the project file, decides the order of the Stage B steps. This file says what each step must hold.

Contents:
1. The change card
2. The ripple table
3. Build or propose
4. Directed mode and the scope fence
5. Scope lock
6. The Stage B sequence
7. Where you build
8. The smallest diff
9. Single sources
10. Twins
11. Copy ripple
12. Mocks and ad assets
13. Project checks
14. QA hand-off
15. The unhappy path
16. Risks, rollback and flags
17. ONE-SHOT rollout and the live metric
18. The net effect line

---

## 1. The change card

Write `CHANGE.md` from `templates/CHANGE.md` at step 4, after the pick, the pick fixes and the bold check, and before HYPOTHESIS.md part 2 and any edit. Reason: bold ideas grow during the build ("while I'm here"), and one change turns into a scattered restyle that nobody can review, judge or revert.

The card holds:
- One change: one idea a user could describe in one sentence of 15 words or fewer. It may touch several files. Two ideas are two runs.
- The hypothesis line: "Because <evidence>, changing <element> to <new design> will improve <metric or feeling> without hurting <guardrail>."
- Surfaces: every screen or page by its ID, and every platform.
- The files you expect to touch.
- The scope list: the elements the change touches. Fixes are checked against it (section 5).
- Out of scope: at least 3 tempting extras you will not do.
- Door type: `two-way` (one revert undoes it) or `one-way` (Stage A only).
- The ladder rung and the ceiling check from the idea card.
- ONE-SHOT: yes or no (section 17).
- The ripple table, every row filled (section 2).
- The build-or-propose result, with the line that failed if any (section 3).
- The rollback note (section 16).

Sources:
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices (plan, validate, then execute)

---

## 2. The ripple table

Fill every row before building. An empty row means the card is not done.

| Ripple | Check |
|---|---|
| Other platforms the parity rule covers | the same change on each, or the change stays a mock |
| UI text | new strings only through the project's string source |
| Tokens and shared components | changing an existing one restyles every screen: proposal only |
| Docs that describe the surface | updated in the same commit as the code |
| Tests and snapshots | the main-path UI test updated; never deleted or loosened |
| Store screenshots, listings, marketing pages | flag "retake needed"; never edit them |
| Accessibility | largest text, screen-reader name, contrast, Reduce Motion |

---

## 3. Build or propose

Run this checklist at step 4 to label the card, and again at Stage B entry. Build only if every line is true. Otherwise the change stays a Stage A proposal, and the card says which line failed.
- One `git revert` undoes it fully. No data migration, no backfill, no change to stored or synced data. Reason: a one-way door needs a human decision; a two-way door can be reversed cheaply.
- At most 12 hand-written product files and 400 changed product lines. Tests, docs, generated files, snapshots, string catalogues and images do not count. 12 leaves room for one screen on 3 platforms under a parity rule (house rule, tune after real runs).
- No change to a business rule, permission, sync rule, API contract or endpoint version. No new table, role, endpoint or setting.
- No existing shared design token or shared component changed. Adding a new shared part is fine where the project's process allows it, done the project's way (usually design-system page first).
- Navigation chrome and system behaviour unchanged: tab bar or dock, back controls and the back swipe, standard sheets, alerts and pickers, bar materials, where controls sit. Reason: platform guidance says to express a brand through familiar components, so boldness lives in the content layer.
- No learned control moved, renamed or removed on a daily-use tool, unless that is the change and the card names who loses which habit. Reason: drastic changes jar frequent users.
- Touches nothing that is not yours to decide: price and plans, legal text, what data is collected or shown, pressure on minors, official content, a new message type, a ONE-SHOT prompt, an open question.
- Costs no money: no new dependency, font, stock image or paid asset.
- Ships on every platform the project's parity rule requires, in this same run (section 10).
- Breaks no line in RULES.md.

No refactor, rename or reformat outside the lines the change needs.

Sources:
- https://fortune.com/2017/05/11/jeff-bezos-shareholder-letter/ (one-way and two-way doors)
- https://developer.apple.com/design/human-interface-guidelines/branding
- https://developer.apple.com/design/human-interface-guidelines/materials
- https://www.nngroup.com/articles/radical-incremental-redesign/

---

## 4. Directed mode and the scope fence

Directed mode: when the argument asks for a specific change, do exactly that and nothing more. Spend the boldness on execution. Never swap the ask for your own idea, and never add an unasked second change; name it in one line under "Also noticed". If you think the ask is a mistake, say so in one sentence and do it anyway. Reason: past directed runs added a progress bar and a score screen nobody asked for.

Scope fence: do not start unrelated pending work in the same turn. If other work is already running, report it on separate lines after this run's result. Reason: mixing a merge or an upload into a design result left the owner unsure what was built.

---

## 5. Scope lock

- Before each commit, run `git diff --name-only <base>...HEAD`. A file not on the card is reverted, or the card is updated and section 3 is run again.
- 2 unplanned product files mean it is no longer one change: the run goes back to Stage A.
- A judge's fix is applied only if it names an element on the scope list. Every other note goes under "Also noticed" (3 lines at most) and is not applied in this run.
- Ideas found while building go to the parked list, never into this change.
- After each fix round, run the blind check again on the same states and sizes.

Reason: if more than one thing changes between before and after, the proof can no longer show what caused the win.

---

## 6. The Stage B sequence

Run this only after `run.mjs go` has recorded a go (`go_recorded` is true).
1. Make your own worktree (section 7).
2. Follow the project's flow, in its order. A typical flow is: status rows; the spec; failing tests first; the smallest diff (section 8); every twin (section 10); the doc page in the same commit; the project checks (section 13); the project's QA (section 14); then the PR, the merge and the release steps the project allows.
3. In a project with no such rules, stop at a draft PR with the proof page linked in its body.
4. Re-capture `after/` from the real build, for the same states, themes and sizes as `before/`. Run the judges again on the same pairs, fill PROOF.md again, and run check-proof again.
5. Update the private page to its Shipped stage.
6. Gate: `PROOF OK` on the real build, every project check exits 0, and the scope lock holds. Then run `node ${CLAUDE_SKILL_DIR}/scripts/run.mjs set <run> outcome BUILT` and go to step 8.

Write every commit message, the PR title and the PR body in plain English, in the project's commit format. The PR body carries the proof page link, the rollback note, the last line of each check and the net effect line.

---

## 7. Where you build

- Build in your own worktree from up-to-date main, never in the main checkout. Record it with `node ${CLAUDE_SKILL_DIR}/scripts/run.mjs set <run> worktree <absolute path>` and the branch with `node ${CLAUDE_SKILL_DIR}/scripts/run.mjs set <run> branch <name>`.
- Before editing, check each target file for changes you did not make: `git -C <main checkout> status --porcelain -- <files>`, and look at the other open worktrees and branches. If any exist, do not edit that file: deliver a mock and name the conflict.
- Never stash, reset, clean or overwrite another session's work.
- On a shared machine: run heavy jobs under the project's lock, only you drive devices, and kill only PIDs you started.

---

## 8. The smallest diff

Build the smallest diff that delivers the whole idea.
- No refactor, rename or reformat outside the lines the change needs.
- Limit: 12 hand-written product files and 400 changed product lines (house rule). Over that, split the change or deliver a mock.

Reason: a 1,500-line diff cannot be reviewed, judged or reverted, and small commits that do one thing are the usual project rule.

---

## 9. Single sources

- Colours, sizes and radii come from tokens. A new part goes into the design system first, the project's way. Otherwise the change stays a mock.
- Product text lives only in the project's string catalogue. Run the project's generator after editing it. Never edit generated catalogues.
- Motion values are reused from the project's motion spec. A new duration or curve needs a written reason and is added to the spec in the same commit. If the project has no motion tokens, ask the owner.
- Write each curve or spring once, then translate it exactly to each platform. Illustrative values:
  - SwiftUI `.timingCurve(0.32, 0.72, 0, 1, duration: 0.42)` equals Compose `tween(420, easing = CubicBezierEasing(0.32f, 0.72f, 0f, 1f))` equals CSS `cubic-bezier(.32,.72,0,1) 420ms`.
  - SwiftUI `.spring(duration: d, bounce: b)` equals stiffness (2 x pi / d)^2 and damping ratio 1 - b, at mass 1. For d = 0.5 s and b = 0.3, that is stiffness 157.9 and damping 17.6.

Reason: a value typed into a screen drifts from its twin and from the spec.

Sources:
- https://developer.apple.com/documentation/swiftui/spring

---

## 10. Twins

- Where the project has twin surfaces (for example an iOS app and an Android app, or a web app that must look like them), the mock before go shows every twin.
- A shipped change goes to every twin in the same run. Styling goes through the shared parts; screen content goes on each screen.
- Separate PRs per platform are fine when that is the project's practice.
- If a twin cannot be built and rendered, the change stays a mock.

Reason: a change on one twin alone breaks the parity rule, and the run cannot prove the other twin.

---

## 11. Copy ripple

- Change the text only in the single source.
- Then run `rg -F "<old text>" -g '!node_modules'`. Update every hit outside generated files in the same commit, or list it with a reason. Typical hits: spec quotes, screen names in the screen docs, QA references that tap by text.
- Update every accessible name that contains the text.
- For a copy change, the owner approves the spec, with the old-to-new list attached, before code.

---

## 12. Mocks and ad assets

- Mock stage: prototypes are static HTML made with the project's mockup tool, written to the work folder. Mock the current screen the same way, so the before and after differ only by the change. No native build before go.
- Ad assets: if a generator script writes the composition, edit the generator, not its output. Re-render with /ad-build and pass /ad-review. If audio exists, rerun /ad-sound and /ad-export. Adding, removing or reordering shots sends the storyboard back to draft for approval.

---

## 13. Project checks

- Run every check the project names for a push or a merge, under its locks.
- Quote the last line of each output in the PR body, and list each one in PROOF.md under "Checks run" as `- exit <code>: <command>`. Never say a check passed from memory. Reason: when CI does not run, nothing else catches a missed check.
- Any failure: fix it, or the change goes no further than a local branch, and you say what failed.
- Update the doc page that describes the behaviour in the same commit as the code. Reason: QA judges only against written sources, so a change without its doc page gives QA no oracle.

---

## 14. QA hand-off

- Hand off to the project's QA with the command the project file names.
- QA checks that the change works and breaks nothing. It never decides whether the change is better. Do not pass it judge scores, and do not ask it to judge the look or conversion.
- If the project's QA runs only on staging, and staging updates only after a merge: before the push, test web, API and worker parts locally against a stand-in server on a free port, and record each staging case as an owner check. A local result never makes a staging case pass. After the merge and the staging deploy, run QA on staging at once and fix forward.
- Answer QA's setup questions in the hand-off message itself, with the answers the project file gives, so QA does not stop to ask.

---

## 15. The unhappy path

Any change to when or how data is written needs these 5 cases, each with a test written first:
1. Offline write, kill, relaunch: the write is still there, and the waiting count is the same.
2. The server rejects it (a fault proxy returning 409 and 500): the UI rolls back or marks the item failed where it lives, in the UI language, with a retry. Nothing is dropped silently.
3. A drop mid-request, then a retry: exactly one record on the server.
4. A 10 s delay: progress shows, and the user can leave (house rule).
5. Back online: the queue drains, and the sync line clears.

If any case cannot be run in this session, do not ship the optimistic version. Ship the read-side move instead.

Sources:
- https://developer.android.com/topic/architecture/data-layer/offline-first
- https://react.dev/reference/react/useOptimistic

---

## 16. Risks, rollback and flags

Write this block in CHANGE.md, in PROOF.md under "Risks and rollback", on the private page and in the PR body.

Risks: at most 5 lines, each `<risk>: <how it was checked, or why not>`. Cover dark mode, the largest text, platform parity, offline, Reduce Motion and any open question touched, where they apply. An open question touched means "Blocked on <question id>", and no go is asked.

Rollback:
- Stage A: "Nothing merged; alternative kept at <path>; branch <name> (if any) can be deleted."
- Stage B, before merge: "Nothing merged; branch <name> can be deleted."
- Stage B, after merge: "Undo: git revert <sha> (one commit), no data to restore."
- Door type: two-way.
- Also invalidates: store screenshots, a docs page, snapshots, or "nothing".
- Flag: "none", or "<name>, removal story <id>, expires <date>".

Flags: use one only if real users (production or a public beta) would see the change before the owner reviews it. It expires within 14 days. Otherwise rely on the revert. Reason: release toggles carry a cost and should not stay much longer than a week or two. A flag for safe rollout is never a flag for measuring the change; flags, events and identifiers are never added to measure a change.

Sources:
- https://martinfowler.com/articles/feature-toggles.html
- https://sre.google/workbook/canarying-releases/

---

## 17. ONE-SHOT rollout and the live metric

Mark a change ONE-SHOT if it moves, adds or rewords a system permission prompt, a review prompt or a tracking prompt. Reason: these are spent once per user. iOS shows the notification alert once, Android treats a second denial as final, the iOS review prompt shows at most 3 times in 365 days, and Play's review quota is not disclosed.

A ONE-SHOT change:
- needs the owner's go in chat on the mock before code, even when the argument already said go;
- is marked ONE-SHOT in CHANGE.md, PROOF.md and the final message;
- carries a release note in the PR body: an App Store phased release (1, 2, 5, 10, 20, 50 and 100% of users over 7 days, pausable for up to 30 days in total, reaching only users with automatic updates) or a Play staged rollout. The store release itself stays the owner's;
- never calls the review API from a button. A persistent link opens the store page instead;
- checks the permission status before asking, and shows the current state when the system will not ask again.

Every shipped change names in PROOF.md the live metric to watch and where it is read. If none exists, write "No metric sees this yet", with the smallest aggregate count that would see it, as a separate proposal. The change must not break an Accessibility Nutrition Label the app already claims. Claiming a new one is the owner's decision.

Sources:
- https://developer.apple.com/documentation/storekit/requestreviewaction
- https://developer.apple.com/documentation/storekit/requesting-app-store-reviews
- https://developer.android.com/guide/playcore/in-app-review
- https://developer.android.com/training/permissions/requesting
- https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases/
- https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels

---

## 18. The net effect line

State the net effect in PROOF.md, on the page and in the PR body, in one line: "Screen now has <n> controls / <n> steps / <n> seconds to first answer (was <m>)." Take each number from metrics.json. Reason: after 2 additive runs in a row the next run must remove or simplify, and the history check needs the count to see it.
