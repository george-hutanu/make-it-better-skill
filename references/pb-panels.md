# Playbook: expert tools and admin panels

Read this for type `panel`: an admin panel, a back-office tool, a staff or super admin console, or any tool that signed-up people use again and again to get work done.

Contents:
1. When this applies
2. Look: jobs, metrics, capture matrix, house style
3. Moves
4. Limits
5. Proof
6. Sources

## 1. When this applies

- The users are signed-up repeat users with no conversion step. Never use the word "conversion" for this type, and never invent a conversion metric. Reason: "improve conversion" gives a daily tool no goal, so the change ends up cosmetic.
- Pick the goal by tool type:
  - a daily expert tool: the primary metric is time and steps on frequent jobs; the guard is errors;
  - a rare, high-stakes internal tool (a super admin console, for example): the primary metric is error opportunities; the guard is steps.
- Activation counts for new accounts: the steps from first login to the first real piece of work done.
- A visual change counts only if it also cuts time, steps or errors, or fixes a real HIG or accessibility break.
- Bold on an expert tool means one of: a step, page or decision gone from a daily job; a new account unblocked; an irreversible mistake made reversible.

## 2. Look

### 2.1 Jobs

- List 5 to 10 jobs the tool exists for. For each, write its frequency, its steps today and its worst failure.
- Rank by frequency x pain and take the top job (house rule).
- Write the tasks for the task run (3 to 5) before you build anything, and freeze them in HYPOTHESIS.md part 1. Reason: tasks written after the build fit the build.

### 2.2 Metrics

Use these, all measured or estimated by you, never read from users:
- Task time by KLM (section 5), relative only.
- Steps (clicks, key presses, page loads) per task.
- Error opportunities: places where one wrong click loses data, sends something or cannot be undone.
- Task success in words: success, partial or fail. Never average them into a number.
- Activation for new accounts: the project file lists the steps. Note where the panel-only part ends (for example, a step that needs a user who joined in another app).

If the product has no live metric for the panel (active admins, task times), say so. Never add tracking, events or IDs to get one. Reason: new analytics is its own piece of work with its own privacy review, and many projects forbid per-person data outright.

### 2.3 Capture matrix

The shared capture rules apply: pinned data and clock, two captures and the stillness check, file names `<screen-id>-<state>-<theme>-<size>.png` in `before/`.

| Axis | Capture |
|---|---|
| Widths | 390, 768 and 1440 CSS px (house rule), plus 2560 px for wide screens and the panel's own breakpoints, such as where the sidebar collapses (the project file lists them). |
| Zoom and reflow | 200% zoom and 320 CSS px reflow on the main state (WCAG 1.4.4, 1.4.10). |
| Themes | Light and dark. |
| Data volumes | 0, 1, typical and large rows, by extending the stand-in fixture, never staging data (the project file gives the counts). |
| States | Every state the change touches, from: ideal, empty (first use), partial, loading, error, plus the project's own states. |
| Keyboard | One keyboard-only pass of the top job: Tab, Enter, Esc, visible focus. Record it. |

Minimum by size:
- Small: the touched state in both themes at 1440 px and at the narrowest desktop width, plus 0 and large data.
- Medium and Large: every state in both themes at every width, every data volume on the main state, and the keyboard pass.
- Write each state you cannot reach, with the reason.

How to capture:
- With the chrome-devtools MCP, `emulate` replaces every setting on each call; pass the viewport and the colour scheme in one call.
- Run the project's stand-in API and the web app on free ports, from a runner script in the scratchpad. Staging only through the project's QA, never production.

### 2.4 House style

- Read the project's design system for the web, its web coding rules and its shared components (the project file names them).
- Build only from existing components and tokens. A new component is a design-system change and becomes a proposal.
- Name each behaviour's app twin, or say why it is web-only.
- Read the HIG page for each control you change, and link it in the proof.

## 3. Moves

Use one of these moves, or say in one line why your idea beats all of them. Check each trap before you pick a move.

1. Empty state with the one action that fills it: status, what this is, one direct pathway that opens the next setup step in place (NN/g empty states). No forced tutorial.
2. Undo instead of confirm, for common actions the server can truly reverse (HIG Alerts and Undo and redo; NN/g confirmation dialogs; Raskin). Trap: the undo must stay reachable long enough for keyboard and screen-reader users. If the shared toast has no button or a fixed short timeout, an undo toast is a design-system change and its own decision (proposal).
3. Bulk actions with row selection (NN/g's 3 rules for bulk actions). Trap: check that the table component supports selection; if not, it is a new component.
4. Details beside the list. Inline editing only for narrow tables; otherwise a non-modal side panel, so people never leave the list (NN/g data tables). Trap: if the shared sheet is modal, a side panel is a new component.
5. Keyboard accelerators, only for the most frequent app-specific commands (HIG Keyboards). Trap: never reuse a browser, OS or screen-reader key, or a letter already in the project's shortcut list; update that list in the same commit. Single-character shortcuts need an off switch, a remap or a focus-only scope (WCAG 2.1.4).
6. Sort by column header, with a reverse (HIG Lists and tables). Keep today's order as the default sort.
7. Fold the navigation. More than 2 levels usually has low usability (NN/g). HIG sidebars: in general no more than 2 levels; consider letting people hide the sidebar; no critical action at its bottom. Trap: moving menu rows breaks habits (section 4).
8. On a rare, high-stakes tool: show the effect before saving (for example "School X moves from Trial to Active until 31.12", in the UI language) and name the target in the button. Fewer error opportunities is the win.

Not bold here: vanity KPI tiles, charts nobody asked for, a first-run tour, a density toggle, or customisation as the fix ("most users won't bother to customize", NN/g flexibility and efficiency).

## 4. Limits

- Habits: move, rename or remove no control, menu row or shortcut unless that is the change, and then the notes say who loses which habit. Reason: a daily tool's users act from memory, so a moved control costs every one of them.
- Keep named, outcome-labelled confirms for rare, irreversible, legal or money actions (the project file lists them).
- Never make a reversible action irreversible.
- For a rare, high-stakes tool: show the effect before saving, name the target in the button, and add a history line with undo where the server allows it.
- Never add per-person, per-account or per-device data to an aggregate view, and never widen who can see a record. Ask the owner.
- Never add tracking, events, IDs or flags to measure the change.
- A change that needs a new shared component (an undo toast, a non-modal panel, row selection) is delivered as a proposal with its mock, unless the owner has approved that component.

## 5. Proof

KLM estimate (relative only, before against after). Operators, from the keystroke-level model:

| Operator | Time |
|---|---|
| K, key press | 0.28 s (average non-secretary typist) or 0.20 s (skilled typist) |
| P, point with the mouse | 1.1 s |
| B, mouse button press or release | 0.1 s (0.2 s for a click) |
| H, move hands between keyboard and mouse | 0.4 s |
| M, mental preparation | 1.35 s, placed by the KLM rules |
| R, system response | measured |

- These are desktop mouse-and-keyboard values. Use them only to compare the before with the after, never as real task times.
- Bar: the after needs at least 20% less estimated time (house rule).
- Sample (Illustrative, not a template): open the sidebar item, wait, click "Add" = M+P+B + R + M+P+B = 2 x (1.35 + 1.1 + 0.2) = 5.3 s plus one R. An "Add" button in the empty state that opens the form in place = 2.65 s, about 50% less, plus one page load saved.

Scripted task run (an agent pilot, not user evidence):
- 3 to 5 tasks, written before building; 5 runs per task on each build (house rule).
- Runners are fresh non-fork helpers whose tools are limited to the browser (no Read, Grep, Bash or Edit), so they cannot see the diff.
- Record per run: success in words, steps, page loads, time and wrong turns.
- Pass: success does not drop, and the median steps fall (house rule).
- Agents pilot findability and step counts only; they do not stand in for real users (UXAgent studies). Label it "agent test, not user research".

Gates (all pass or fail):
- KLM: at least 20% less estimated time on the target job, or an error opportunity removed on a high-stakes tool (house rule).
- Task run: as above.
- No moved, renamed or removed control outside the change.
- Targets at least 24x24 CSS px (WCAG 2.5.8), or 44x44 px when the project rule says so. Contrast 4.5:1 for text, 3:1 for marks (WCAG 1.4.3, 1.4.11). Reflow at 320 px and 200% zoom without lost content or action. Accessibility failure counts may not rise.
- Keyboard: the top job completes with Tab, Enter and Esc, with visible focus, in no more key presses than before (house rule).
- No new bans tells (the expert-tool tells included).

The proof shown to the owner:
- the ranked job list;
- the KLM table before and after, with the % change and the bar;
- the task-run table;
- screenshots at 1440 px and the narrowest desktop width, light and dark (780 px wide WebP at quality 82, 300 KB at most each; house rule), plus the keyboard-only recording;
- the HIG pages and rules checked;
- the app twin, or why the behaviour is web-only;
- a "what got worse or riskier" line, which is never empty.

Claim tags: KLM and step counts are PROXY, the task run is PROXY, a business effect is HYPOTHESIS. Only a lab number measured before and after with its command is MEASURED.

## 6. Sources

Sources:

When this applies and Look:
- https://www.nngroup.com/articles/complex-application-design/
- https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/
- https://www.nngroup.com/articles/success-rate-the-simplest-usability-metric/
- https://www.nngroup.com/articles/response-times-3-important-limits/
- https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
- https://code.claude.com/docs/en/sub-agents

Moves:
- https://www.nngroup.com/articles/empty-state-interface-design/
- https://developer.apple.com/design/human-interface-guidelines/alerts
- https://developer.apple.com/design/human-interface-guidelines/undo-and-redo
- https://www.nngroup.com/articles/confirmation-dialog/
- https://alistapart.com/article/neveruseawarning/
- https://www.nngroup.com/videos/bulk-actions-design-guidelines/
- https://www.nngroup.com/articles/data-tables/
- https://developer.apple.com/design/human-interface-guidelines/keyboards
- https://www.w3.org/WAI/WCAG21/Understanding/character-key-shortcuts.html
- https://developer.apple.com/design/human-interface-guidelines/lists-and-tables
- https://developer.apple.com/design/human-interface-guidelines/sidebars
- https://www.nngroup.com/articles/progressive-disclosure/
- https://www.nngroup.com/articles/dashboards-preattentive/
- https://www.nngroup.com/articles/flexibility-efficiency-heuristic/
- https://developer.apple.com/design/human-interface-guidelines/onboarding

Proof:
- https://en.wikipedia.org/wiki/Keystroke-level_model
- https://arxiv.org/abs/2502.12561
- https://arxiv.org/abs/2504.09407
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
