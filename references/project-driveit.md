# DriveIt project file

Read this file at step 0 of every run in the DriveIt repository, after safety.md. It holds every DriveIt value the general files leave out. Paths are relative to the main checkout, `/Users/georgehutanu/projects/driveit`. Every value was checked against the repo on 2026-11-22. A value marked UNVERIFIED was not found in the repo: never build a rule on it. A default marked "proposed" is the lead's default until the owner answers.

Contents
1. Rules to read, in order
2. Owner questions and their proposed defaults
3. Questions that are never yours
4. Status sync and the half-way rule
5. Staging, money and test numbers
6. The real .env and other never-touch files
7. Devices, sizes and builds
8. Locks, ports and load caps
9. Design sources, tokens and twins
10. Mockups, scenes and ads
11. Motion
12. Speed
13. Copy, strings and voice
14. Messages, push and PDFs
15. Permissions, minors and prices
16. Web pages and panels
17. Analytics
18. Roles, personas and competitors
19. QA tools to reuse
20. The after-go chain
21. The /qa hand-off
22. Never-break anchors
23. Lens 7 and 8 examples
24. Conflicts in the sources
25. UNVERIFIED values

## 1. Rules to read, in order

Read these before the first idea, because each one can veto a change:
- `CLAUDE.md`, then `docs/README.md`, then `docs/08-engineering/handover.md`.
- `docs/08-engineering/workflow.md`, `coding-standards.md` and `testing.md` in the same folder. Cite their rule IDs (S-, T-) in code and tests, because CLAUDE.md requires it.
- `docs/01-product/open-questions.md`, because any change that touches an open question stops there.
- `docs/05-screens/design-system.md`, `docs/05-screens/design-tokens.json`, `docs/05-screens/gestures.md` and `docs/05-screens/screens.md`.
- `docs/02-domain/glossary.md`, `docs/02-domain/permissions.md` and `docs/02-domain/business-rules.md`.
- `.claude/skills/qa/references/safety.md`. The QA skill's never-list binds you too, because the same shared Mac and staging are in play.
- Apple's Human Interface Guidelines, for every app and every web page (S-13). Read a page as JSON: `curl -s https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<slug>.json`. Android looks and behaves like iOS, not Material (S-68, S-69). The web looks and behaves like the apps (S-74).

## 2. Owner questions and their proposed defaults

Each default below holds until the owner answers. Write "proposed" next to it wherever you rely on it.
1. Invocation: the skill keeps auto-invocation (proposed).
2. Versioning: the skill rewrite is not committed; a dated copy of the old skill is kept (proposed).
3. A go on the mock counts as the spec approval of workflow.md step 4. The skill never edits workflow.md (proposed).
4. /qa before push: web, API and worker changes get a local run against the stand-in API before the push. The staging cases become owner checks, and /qa runs on staging right after the merge, fixing forward (proposed).
5. KEPT OLD with a proposal is an acceptable outcome (proposed).
6. First render: before captures and the top problem come first, by 10 to 15 minutes; a first render within 10 minutes only on repeat runs (proposed).
7. Parallel cap: 8 helpers at once. CLAUDE.md says 7 sessions and the memory says 6 to 8 (proposed; see section 8).
8. Open questions: never decide one. Deliver "Blocked on Q-NN" with a recommended answer marked proposed, except for the questions in section 3 (proposed).
9. When the design system and the HIG disagree, the design system wins and the conflict is written on the page (proposed).
10. Slide-to-confirm (CAL-16, ROUTE-01) is never copied to a new place (proposed). Reason: it has no tap alternative, which may fail WCAG 2.5.7.
11. The star rating silences its haptic under Reduce Motion (E-15 notes, "case 21"). Keep it, and never tie haptics to Reduce Motion in new work (proposed).
12. Edge swipe zone: 24 pt or 24 dp (proposed; gestures.md says 24, design-system.md rule 9 says 20).
13. No engagement mechanics on screens minors may use: no streaks, badges, countdowns or nudges (proposed).
14. SMS keep their Romanian diacritics, and every SMS change reports its segment count (proposed). Reason: ș and ț force UCS-2, which roughly doubles the segments.
15. Web panel voice (CPY-043 finds it unwritten): ask the owner, never decide (proposed).
16. The Romanian slop word list in the copy playbook is a proposal the owner may edit (proposed).

## 3. Questions that are never yours

- Lawyer questions: Q-20 to Q-24, Q-36, Q-37 and Q-50 to Q-61 (the lawyer table in open-questions.md). They never get a proposed answer.
- Money question: Q-47 (a lasting domain). It never gets a proposed answer.
- Q-58 (scene name), Q-59 (Rive or native), Q-60 (who checks road-rule wording) and Q-61 (v2- tokens for scenes) sit in the lawyer table but read like product questions. Treat them as lawyer questions until the owner moves them.
- Other open questions you will meet: Q-09 (plan prices), Q-21 (minors), Q-43 (when data counts as old; built with 24 hours, proposed), Q-56 (analytics storage consent).

## 4. Status sync and the half-way rule

The owner tracks progress in `docs/01-product/epics/`, so it must match reality at every moment.
- Before the first line of code: set the story row and its epic to `doing`, and update "Now" in `docs/01-product/epics/README.md`.
- When the story is done: set its row to `done`, set its row in `docs/01-product/qa-status.md` to "Ready for QA", update the epic and "Now", all in the same commit as the work.
- Half-way rule: when work stops, leave the story `doing` and write what is left in the epic's `notes.md`. Leave a draft PR as a draft.
- A story added, split or dropped updates the epic table, the story count in the index and qa-status.md.
- A change with no story still gets one, because every commit starts with a story ID. Name the branch like the spec file (`E-15-41-short-title`), or `make-it-better/<slug>` while no story exists yet.

## 5. Staging, money and test numbers

- Money: free only, except Railway, the Apple Developer account, the Stripe sandbox and Google Play Console (handover.md). Anything else that costs money is the owner's call.
- Staging hosts, the only ones you may reach: `api-staging-00bf9585.up.railway.app`, `web-staging-edda3691.up.railway.app`, `admin-staging-fb08df07.up.railway.app` and `powersync-staging-bd37e050.up.railway.app` (docs/07-operations/staging.md).
- Production is `driveit.ro`, `api.driveit.ro` and the git ref `production` (docs/07-operations/production.md). It waits for the owner (E-14-01), so a run never touches it.
- Railway: only `railway logs`, `railway status` and `railway whoami` (QA safety.md section 15). Before a network write, `railway status` must show `staging`. If it does not, stop and tell the owner: never switch the environment yourself, because the guard blocks `railway environment`.
- Test numbers: `+40700000000` to `+40700000999` with code `000000` (T-11; QA safety.md section 6). Sign up only on claimed numbers 122 to 989. Seeded 010 to 121 are look-only. Never log in as 000, 001, 050, 089 or 990 to 999. Name every account "Qa" with last name "Test", and everything you create "QA <run id>", so cleanup can find it.
- Redaction patterns for the proof page: phone numbers as `+40 7xx xxx xxx` and `07xx xxx xxx`, the CNP (13 digits, P-13), and every `*.up.railway.app` host above.
- Stripe: test mode only; skip card cases unless the owner types the card. Never a live key (`sk_live_`, `pk_live_`, `rk_live_`).
- Super admin panel: out of scope, because it needs the owner's authenticator code.

## 6. The real .env and other never-touch files

- Never run a script that reads `../../.env`, because this Mac's `.env` holds a real `app_migrate` database address (QA safety.md section 5). That covers `pnpm check` (root), `pnpm test`, `start` or `check` in `apps/api`, `apps/worker` or `packages/db`, and `migrate`, `bootstrap`, `import-bank`, `seed:*` and `dossier:rekey`. The project guard blocks these.
- A worker or db test runs only behind the SPC-119 guard (QA special-surfaces.md): first `/usr/bin/grep -E '^DATABASE_URL_[A-Z_]+=' .env | /usr/bin/grep -vE '@(localhost|127\.0\.0\.1):'` must print nothing, then one test with `node --env-file-if-exists=../../.env --test --test-concurrency=1 --test-name-pattern "<name>" test/<file>.test.ts` under the heavy lock. Prefer pure unit tests.
- Never read or print `.env`. Never write `REVIEW_LOGIN_CODE`, `APNS_TOPIC=ro.driveit.app` or `WEB_INDEX=true` for a hosted service, because each one is production (QA safety.md section 4).
- Never run `apps/web/test/screenshots.ts`, because it writes into the E-13 design folder.
- Never touch `store/` listings, `tools/android-play.sh`, `tools/android-upload-key.sh` or `tools/play-upload/`: Play uploads are the owner's step (E-01-14). The owner also pastes store text himself (store-listing.md).

## 7. Devices, sizes and builds

- Primary iPhone: iPhone 17, 402x874 pt (1206x2622 px), scale 3. Smallest: iPhone SE 3rd generation, 375x667 pt, scale 2 (QA run-ios.md).
- Android: your own Pixel 7 class AVD, 1080x2400 px at 420 dpi, android-36 (QA run-android.md sections 3 and 8). Never `emulator-5554` and never the template `DriveIt_API36`, because both belong to the owner and other sessions.
- Web widths: 390x844, 768x1024 and 1440x900 CSS px, plus 375x667 and 2560. Panel breakpoints come from the QA sweep list: 320, 375, 520, 521, 640, 760, 761, 764, 767, 768, 900, 901, 1024, 1100, 1101, 1280, 1440, 1920 and 2560 (QA checks-web.md). The touch layout applies at 767 px and below, and on any touch-only pointer (WEB-021).
- Mockups render at 390x844, scale 3 (QA VIS-027).
- iOS builds for simulators: `DriveIt Staging` (`ios-staging-sim`) or `ios-release-sim` only. Android: only the `staging` build type, `:apps:android:app:assembleStaging`. Reason: the Debug builds call `localhost:3000`, which another session owns.
- A build that really asks for notifications: on iOS `AppConfig.asksNotifications` is true; on Android `ASKED_NOTIFICATIONS` is unset on a fresh install.
- States: STATE-01 empty, STATE-02 loading, STATE-03 error, STATE-04 offline (the web has none, so use STATE-03), STATE-05 no access, STATE-06 plan closed, STATE-07 forced update (screens.md). S-62 requires loading, empty, error and offline on every screen. Reach them with the staging demo accounts and the UI test stubs (`StubAPI.swift`, `StubApi.kt`), or `fault-proxy.mjs` on your own device.
- Data volumes for expert screens: 0, 1, 40 and 400 students; 1 and 15 instructors (house rule, proposed). Extend the stand-in fixture, never staging data.

## 8. Locks, ports and load caps

- Heavy jobs run under `.claude/skills/qa/scripts/heavy-lock.sh <heavy|android> <wait s> <run s> -- <argv>`: `heavy` (lock `/tmp/driveit-heavy.lock`) for Xcode and pnpm checks, `android` (lock `/tmp/driveit-heavy-android.lock`) for Gradle and the emulator. Never hold both, and never touch the lock files. Exit 144 means another session killed the job.
- Helpers at once: 8 when the load is under 18, 4 at 18 to 36, 2 above 36 (QA safety.md section 16). The owner's worker memory uses the 5-minute load above 36 for the same cut; read both columns of `uptime`. At most 2 simulators and 1 emulator for the whole run.
- Ports you never bind: 3000, 3001, 3100, 3107, 5037, 8089, 8109, 8762, 9090, 9464, 9465, 54320, 54330 and 54350. Check a port is free with `lsof -nP -iTCP:<port> -sTCP:LISTEN` first.
- Never kill by name or port, never stop the repo's docker compose stack, never run `tools/check-sync.sh down` or `pnpm db:down`. Run `pnpm check:sync` only under the heavy lock, because its stack has a fixed name and fixed ports.
- Disk: each worktree's DerivedData is about 3.5 GB (handover.md). Delete your own when the run ends.

## 9. Design sources, tokens and twins

Order of authority (QA VIS-026): the story's "Done when" and screens.md, then design-system.md and design-tokens.json, then the drawing. Approved drawings are the E-15 `direction/*.dc.html` files.
- Judge anchor, approved and shipped: the store screenshots in `store/screenshots/ios/` and `store/screenshots/android/` (read only; for example `store/screenshots/ios/01-student-home.png`).
- System card sources: design-system.md rules 1 to 9, design-tokens.json, gestures.md and `tools/design-mockups/look2.py`.
- Only `v2-` tokens and look2.py parts. A new part is added to design-system.md first (rule 7). No colour, size or radius is typed into a screen.
- Token names in code: `Color.diV2Paper` (iOS), `DI.colors.v2Paper` (Android), `var(--color-v2-paper)` (web).
- Type: the system font on iOS and the web, Inter on Android; the condensed face is the system compressed width on iOS and Barlow Condensed on Android and the web. Default text is `v2-text`, 15/21.
- Spacing: `space-1` to `space-12`. QA checks raw values with VIS-238 to VIS-246.
- Floors: taps 44 pt, no text under 11 pt (rule 4); text 4.5:1 and marks 3:1 (rule 6). Colour pairs sit under `color.contrast` in design-tokens.json and are tested by `packages/design/test/tokens.test.ts`.
- Look: one plane, no cards and no shadows, text left-aligned (rule 8).
- Twins, the parity rule: every change lands on iOS (`apps/ios/DriveItDesign`), Android (`apps/android/design`) and the web (`apps/web/src/ui/redesign`) when the screen exists there, and in look2.py for mocks. Styling goes into these shared layers, never into one screen.

## 10. Mockups, scenes and ads

- Mocks come from `tools/design-mockups/look2.py` and `tokens.py`. Run `v2.py` only with `DRIVEIT_OUT` set to a scratch folder, because its default output is inside the repo.
- Question scenes need the autoplay driver that calls `__qaRun` and sets the title to DONE, or a recording comes out blank. The scene test reads the packed page `apps/ios/DriveIt/QuestionScene/question-scene.html`; after editing `kit.js`, run `python3 tools/question-images/pack.py`.
- Ads: generators are `ads/gen_*.py` (`gen_v2.py`, `gen_flows.py`, `gen_covers.py`, `gen_autoclasa.py`, `gen_progress_v2.py`). Edit the generator, never the composition it writes, because the next run overwrites a direct edit.

## 11. Motion

- Sources: design-system.md, `docs/05-screens/animated-lessons.md` and the QA motion table (MOT- rows in `.claude/skills/qa/references/checks-motion-perf.md`, which also holds the sections Commands and Reading the frames). There are no motion tokens; take values from animated-lessons.md.
- iOS is the reference platform (S-68, S-69): Android matches the iOS motion and has no ripples.
- Sheet curve, the same on all three: SwiftUI `.timingCurve(0.32, 0.72, 0, 1, duration: 0.42)`, Compose `tween(420, CubicBezierEasing(0.32f, 0.72f, 0f, 1f))`, CSS `cubic-bezier(.32,.72,0,1) 420ms`.
- Scene cards rise 10 points and fade over 0.38 s, 0.05 s apart. The frame time step is capped at 0.05 s, so a slow frame never makes a car jump.
- Sounds follow the silent switch and the volume (animated-lessons.md, result sounds). Android minSdk is 26.
- Frame-rate test: the scene check steps motion at 30, 60 and 120 fps (UNVERIFIED on main: `pnpm test:scenes` exists only in worktree branches today).

## 12. Speed

- Budgets (docs/07-operations/performance.md): app cold start under 2 s, data under 3 s, no main-thread block over 100 ms. Web: Total Blocking Time at most 200 ms (MOT-098); a moving placeholder by 1 s (MOT-082).
- Local production build: `pnpm --filter @driveit/web build`, then from `apps/web` `pnpm exec next start --port <free port>` with `API_URL` set to the stand-in API (`apps/web/test/stub-api.ts`), never the dev server and never port 3000 or 3100.
- Cached data age: the sync line (SHELL-15, E-06-01). Data counts as old after 24 hours (Q-43, proposed).
- Never start the performance.md local stack (ports 3000 and 8089), and never load-test staging.

## 13. Copy, strings and voice

- Catalogue: `packages/strings/strings.json`. Each entry has a `note`. Regenerate with `pnpm --filter @driveit/strings run generate`; check with `pnpm check:ui-text`. Reason: iOS, Android and the web read the generated files, so one edit reaches all three.
- Voice: "tu" and the singular imperative, never "dumneavoastră", short sentences (E-14-11 item 2). Comma-below ș and ț, never ş or ţ.
- Glossary (`docs/02-domain/glossary.md`): "ședință" for a lesson, never "lecție"; "cursant" for a student, never "elev".
- No exclamation marks (CPY-062: none in any spec today). Never "Continuă" or "OK" on a pay control (UX-139).
- Approved exceptions, never "fixed": the em dash in `landing_page_title`, "într-un singur loc" in `landing_schools_2` and "elevi" in `plan_store_benefit` (E-13-12, E-13-06).
- Scanner: `node .claude/skills/qa/scripts/ro-copy-scan.mjs packages/strings/strings.json`. Every SOFT line is read by a person.
- Never-touch strings: questions, answers and explanations of the question bank (`docs/07-operations/question-bank.md`; Q-60), legal text in `packages/strings/legal/`, and `pdf_not_receipt`.
- Smallest phone for copy: iPhone SE 3rd generation, 375x667 pt.

## 14. Messages, push and PDFs

- SMS: Twilio (ADR-010). Email: only the login code, through Resend. Production senders reject every send (`MissingSmsSender`, `MissingEmailSender`). Never send to a real number; prove a message offline.
- Push (ADR-043): the payload is `{kind, change, lessonId}`, with no names or text. iOS gets `title-loc-key` and `loc-key`; Android builds the notification from `strings.xml`. So push text ships only with an app build.
- PDFs: keep `Acest document nu este chitanță sau factură.` word for word (`pdf_not_receipt`, R-16, E-12-08).
- Minors: anything that may reach a minor is gated by Q-21.

## 15. Permissions, minors and prices

- S-67 is stricter than the HIG: a permission prompt appears when the feature is first used, with a Romanian reason. Today iOS asks for notifications on the first home after login (`PushModel.swift`) and Android in `askNotificationsOnce()` (`MainActivity.kt`). QA lines: UX-007, UX-011, UX-012.
- OTP autofill exists (DILineField `.oneTimeCode`, `SmsCodeConsent.kt`). No review prompt exists.
- Account before value: the app opens on home, not on the login, for a returning user (UX-013), and the sign-in screen says why an account is needed (UX-008). Check the SMS login flow (E-03) against these lines.
- Minors' screens: anything a student sees. The open question is Q-21; related rules F-05 and R-19.
- Prices are open (Q-09). Purchases run on iOS only. Store copy names no price.

## 16. Web pages and panels

- The web follows the apps and the HIG (S-74), so run the HIG check on every web control you change and name its app twin.
- Targets: 44x44 CSS px at every width (A11Y-111; `redesign.css`). The skip link "Sari la conținut" exists; the web has no touch gestures.
- Landing (PUB-01, `apps/web/src/ui/redesign/Landing.tsx`): exactly one `h1`, `lang="ro"`, no store links yet (E-13-12 decision 3). Outside scripts, images and fonts are forbidden (E-13-12 case 4; UNVERIFIED wording).
- Panel activation: first instructor invited (PPL-13), first student invite code shared (PPL-18), first car (CAR-02), first lesson saved (WEB-05). The panel-only part ends at the invite, because the lesson needs a student who joined in the app.
- Named confirms to keep: DOSS-20, PPL-15 and PPL-07. Shared parts: `Sheet`, `Alert` and `Toast` in `apps/web/src/ui/redesign/Overlays.tsx`; reuse them, never a new overlay.
- Accessibility test: `apps/web/test/a11y.test.ts`. Stand-ins: `apps/web/test/stub-api.ts` and `stub-school.ts`.

## 17. Analytics

- Only aggregate counts exist: app opens and tab use, per day, role (`student`, `staff`), platform and app version, sent to DriveIt's own API with no third-party SDK (ADR-012, E-13-09). No ID, name, phone or CNP in an event (P-13). Storage consent is open (Q-56).
- So funnels, D1 and D7 retention, and active admins per week cannot be measured. Use proxies and tag them PROXY. Post-ship reading is only before and after by date.

## 18. Roles, personas and competitors

- Roles (permissions.md): student, instructor, independent instructor, school admin, super admin, and signed out.
- Default personas: a 17-year-old learner; a 19-year-old student booking a first lesson; a 45-year-old instructor; a school admin; a parent of a minor. For bulk content, the reader is a learner preparing for the exam.
- Competitors (docs/01-product/overview.md): TestePermis.ro, SoferOnline, CursantPro and Drivendu.
- Android share in Romania: about 74% (UNVERIFIED; StatCounter figure not in the repo).

## 19. QA tools to reuse

All in `.claude/skills/qa/scripts/`. Use them with the project thresholds in `thresholds.json` (`target.min_pt` 44) and never weaken them:
- `contrast.mjs shot.png --box x,y,w,h` for text and mark contrast.
- `python3 frames.py DUMP --min 44 --overlaps` for iOS target sizes and overlaps (`--min 48` on Android).
- `python3 pxdiff.py A.png B.png --thr 0` for the stillness check.
- `web-probe.js` for web findings; `ruler.py` for measurements; `fault-proxy.mjs` for error states (`error:409`, `error:500`).
- `ro-copy-scan.mjs` for Romanian copy; `AccessibilityPassUITests.swift` for the iOS accessibility pass.
- The QA skill's status command: `node .claude/skills/qa/scripts/qa.mjs status`. Check it before editing that skill.

## 20. The after-go chain

Follow it to the end without asking again (owner memory, "Autonomous lead"):
1. Story and status rows (section 4).
2. The spec from `docs/08-engineering/story-spec-template.md`.
3. Your own worktree from up-to-date main.
4. Failing tests first, citing rule IDs.
5. The smallest diff on every twin, and the doc page in the same commit.
6. The checks, under the heavy lock, quoting the last line of each: `pnpm format:check`, `pnpm check:ui-text`, `./gradlew lintDebug` when Android changed, and the changed screens' unit and UI tests (iOS with `-only-testing`). Not root `pnpm check` (section 6).
7. QA as in section 21.
8. Commits start with the story ID, as the repo's local git identity.
9. Push your branch, open the PR as `george-hutanu` (`gh auth switch --user george-hutanu`), merge once the checks pass. CI does not run; main deploys staging.
10. TestFlight with `tools/ios-testflight.sh` only when iOS changed, and only after a proven go.
11. Name in the PR the store screenshots the change affects, so they are retaken (E-14-08 item 6).
12. Done rows and "Ready for QA".

## 21. The /qa hand-off

- App changes: run /qa before the push. Web, API and worker changes: a local run against the stand-in before the push, then /qa on staging after the merge (proposed, question 4).
- Next line: `/qa <story> only=<platforms>`, with platforms from `ios,android,web,admin,public,api,jobs`.
- Private page links (the proof page): record them in the epic's `notes.md`, as E-15 notes.md does for the design canvas.
- Pre-answer the QA start questions in the hand-off so QA does not stop: "Staging hosts and test numbers with code 000000: yes. New accounts on claimed numbers 122 to 989, named QA <run id>, deleted at the end: yes. Stripe card cases: skip. Super admin panel: out of scope."

## 22. Never-break anchors

Approved anchors a change must keep:
- Every learner question has three answers, never two (owner memory).
- A status word you cannot tap is never link blue. Pickers are searchable (handover.md).
- The last row of every tab clears the tab dock (E-14 notes.md, with a UI test per role).
- UI text comes only from `packages/strings` (S-06), in Romanian.
- No store listing changes or submissions (E-14-08). No domain bought (Q-47).
- A new logo or name is a mock first and reaches the app only after go.

## 23. Lens 7 and 8 examples

- Lens 7, data you already hold: the next lesson's time and place on the student home; how many practice tests in a row passed; which instructor has free hours this week.
- Lens 8, moment and emotion: the night before the exam; the first booking; a lesson moved by the school; the first failed practice test.

## 24. Conflicts in the sources

- CLAUDE.md and workflow.md step 2 say ask the owner first; handover.md and the owner memory say decide and keep going. Ask only for open questions and money; decide the rest.
- workflow.md step 4 wants spec approval; the owner memory treats the mock go as approval (question 3).
- workflow.md step 9 says `pnpm check`, which reads the real .env through the API, worker and db tests. Use the checks in section 20.
- workflow.md step 8 asks for a check on a real iPhone and Android phone. A run cannot do that: write it as an owner check.
- design-system.md rule 9 says 20 pt from the edge; gestures.md says 24 pt (question 12).
- The owner memory says switch Railway with `railway environment staging`; the guard blocks it. Stop and tell the owner instead.
- Commit 01760f92 has no story ID, against CLAUDE.md.

## 25. UNVERIFIED values

- `pnpm test:scenes` and its 30, 60 and 120 fps cases: only in worktree branches, not on main.
- E-13-12 case 4 wording on outside scripts, images and fonts.
- Android share in Romania (about 74%).
- The exact iOS and Android lines in `PushModel.swift` and `MainActivity.kt`: names checked, line numbers not.
- Production Railway host names: not written in the repo, so the guard has no rule for them.
