# Worked examples

Read this file when you are unsure what a good run looks like, best before you write candidates. Each example shows the size and shape of one bold change, one per target type, in a fixed form. They show how big a change is and how it is proven. They are not ideas to reuse: never copy one, because a copied answer skips the evidence that made it right. Numbers, and some details, are invented to complete each example; they are not real measurements. Check any DriveIt fact in the repo before you rely on it.

Contents
1. app: a question explanation
2. web: a public landing page
3. panel: a calendar with no instructors
4. visual: an illustration set
5. motion: a booking that lands
6. speed: a home screen that waits
7. copy: a vague error message
8. message: a moved-lesson push
9. text: a payment statement PDF
10. prompt: an agent prompt

The form, in this order: target, evidence, obvious move rejected, chosen move, diff size, proof, outcome, slop version refused.

## 1. app: a question explanation

Illustrative, not a template.
- Target: the explanation a learner sees after a wrong answer in a DriveIt practice question.
- Evidence:
  - The explanation is a 6-line paragraph at 375 pt wide, under the three answers (capture, grade B).
  - 3 of 5 five-second readers could not say which rule they broke (proxy test, grade C).
  - The scene can replay from any moment, so the wrong choice can be shown moving (code read, grade B).
- Obvious move rejected: bold the key word in the paragraph. It changes emphasis, not understanding, and it touches the question bank's wording.
- Chosen move: replay the scene from the learner's own wrong choice, then from the right one, with the explanation text unchanged below. Lever: show the cause, not tell it.
- Not built: "lead with the one-line rule broken and cut the paragraph to 2 lines". The question bank's wording is never-touch content and Q-60 (who checks road-rule wording) is open, so that part became a proposal.
- Diff size: 3 product files on iOS, 3 on Android, 1 in the scene kit, 140 lines. The three answers stay three.
- Proof: 3 judges, both orders: 3 of 3 prefer the after; the lowest judge scores 7.6 against 6.2. Five-second test: 5 of 5 name the rule, up from 2.
- Outcome: BLOCKED on Q-60 for the wording part, with the replay built and proven as a mock. Next line names Q-60.
- Slop version refused: an "Ups!" header with an emoji over the same paragraph. It breaks the no-exclamation rule, it adds tone on an exam screen, and it explains nothing.

## 2. web: a public landing page

Illustrative, not a template.
- Target: DriveIt's public landing page, PUB-01 (`apps/web/src/ui/redesign/Landing.tsx`).
- Evidence:
  - The only action is "Intră în cont", in the top bar and the hero, and its string note says it signs in school admins only (code read, grade A).
  - Students and instructors get three anchor links (#scoli, #instructori, #cursanti) and the line "Aplicația DriveIt este pentru iPhone și Android." with no store link (code read, grade A).
  - The web cannot create an account: SHELL-10 and SHELL-11 have no web screen (screens.md, grade A).
- Problem score: severity 3, reach 3, goal 3 = 27. A relevance problem, not a styling one.
- Obvious move rejected: restyle the three audience sections. Restyling does not give a student a next step.
- Chosen move: each audience gets its own primary action and one line of value in the hero. School admins keep "Intră în cont"; students and instructors get "Instalează aplicația pe telefon și intră cu numărul tău." Lever: one next step per audience.
- Gate: store links are blocked by E-13-12 decision 3 ("No store links yet"), so the links are an owner question, not part of the change.
- Diff size: 1 page file, 1 style file, 4 new strings, 70 lines.
- Proof: five-second answers to "who is this for, and what would you tap" for each audience: 4 of 5 right after, 1 of 5 before. 3 judges, both orders, 3 of 3 prefer the after.
- Outcome: PROPOSED, with one owner question on store links.
- Slop version refused: a gradient hero, "Trusted by 500+ schools" and a countdown. The count is invented, the countdown is a false deadline, and both are on the bans list.

## 3. panel: a calendar with no instructors

Illustrative, not a template.
- Target: the school panel calendar when the school has no instructors, WEB-08 (`apps/web/src/ui/redesign/Calendar.tsx`).
- Evidence:
  - The empty state is a title and one line, with no action (code read, grade A).
  - Keystroke-level model today: point and click "Instructori" in the sidebar, wait for the page, point and click "Adaugă" = 5.3 s plus one page load (KLM, grade B).
  - Every new school passes through this state before its first lesson (activation steps, grade B).
- Problem score: severity 3, reach 3, goal 3 = 27.
- Obvious move rejected: recolour the empty-state text. It changes nothing a school admin does.
- Chosen move: an "Adaugă un instructor" button in the empty state that opens the existing add sheet (PPL-13) in place. Lever: remove a step.
- Diff size: 1 page file, 1 test file, 1 new string, 35 lines. The sheet is the shared one, so no new part.
- Proof: KLM after = 2.65 s and no page load, 50% less operator time. First-click test: 10 of 10 on the button, against 6 of 10 on the sidebar before. 3 judges prefer the after in both orders.
- Outcome: BUILT, merged after the project checks and QA.
- Slop version refused: an illustration of an empty classroom and "Hai să începem!" over the same text. It adds an exclamation mark and a picture, and still no action.

## 4. visual: an illustration set

Illustrative, not a template.
- Target: the 197 road-scene illustrations of a driving theory app.
- Evidence:
  - Line weights vary from 1 to 4 px across scenes drawn at the same size (measured, grade A).
  - Three camera angles are mixed inside one chapter (capture sheet, grade B).
  - Judges flagged "inconsistent style" on 4 of 6 sample pairs (judge notes, grade C).
- Obvious move rejected: round the kerb corners in every scene. It is one detail repeated 197 times, sold as a system.
- Chosen move: one drawing system for every scene: one line weight, one palette from the tokens, one camera angle per scene type, chosen from references.
- Boundary: a redraw of a whole set is a design job, not one bold change. The run wrote the brief to `handoff.md` with the evidence and the system card.
- Diff size: none in product; a 1-page brief and 3 sample scenes.
- Proof: the 3 sample scenes against the 3 originals, 3 judges, both orders: 3 of 3 prefer the samples.
- Outcome: PROPOSED, with the Next line `/craft <path to handoff.md>`.
- Slop version refused: soft 3D blobs with glossy highlights. They copy a fashion, break the one-plane, no-shadow look of the design system, and make signs harder to read.

## 5. motion: a booking that lands

Illustrative, not a template.
- Target: what the screen does after a learner books a lesson.
- Evidence:
  - After the booking a toast says the lesson is saved and the list jumps; the new row appears with no link to the slot tapped (frame strip, grade A).
  - 2 of 5 readers looked for the lesson in the wrong day (proxy test, grade C).
  - The project's sheet curve and stagger values already exist in its motion spec (doc read, grade A).
- Obvious move rejected: a longer toast with an icon. It tells, and it covers the list.
- Chosen move: the chosen slot moves into its place in the day list with the project's existing curve, and the row stays highlighted for 1 s. Under Reduce Motion it cross-fades instead. Lever: spatial continuity.
- Diff size: 2 files on iOS, 2 on Android, 1 on the web, 110 lines, the same curve on all three.
- Proof: frame strips stepped at 30, 60 and 120 fps show no jump. Judges: 2 of 3 prefer the after, 1 calls it the same.
- Outcome: KEPT OLD. The win rule needs no judge preferring the before and the lowest judge 0.5 points up; the lowest judge was only 0.2 up. The after is saved as `alt-1`.
- Slop version refused: full-screen confetti and a "Sound: on" toggle. Motion without a purpose, sound the user did not ask for, and a celebration on a routine task.

## 6. speed: a home screen that waits

Illustrative, not a template.
- Target: the home screen of an offline-first app that still shows a spinner until the network answers.
- Evidence:
  - Tap to useful content: median 2.9 s over 5 runs, simulator Release build, load 4.1 (measured, grade A).
  - The data is already on the phone from the last sync (code read, grade A).
  - The spinner shows for more than 300 ms on every cold start (frame strip, grade A).
- Obvious move rejected: a shimmer skeleton. It makes the wait prettier, not shorter.
- Chosen move: render from the local copy at once, and show the data's age in the product's existing sync line until the network answers. Lever: stop waiting on the network for data you hold.
- Diff size: 2 files on iOS, 2 on Android, 90 lines, plus 2 tests for stale and fresh data.
- Proof: median 0.6 s after, 5 runs each, same build type and load. Guardrail: no main-thread block over 100 ms. Judges: 3 of 3 prefer the after.
- Outcome: BUILT.
- Slop version refused: a progress bar that fills on a timer whatever the network does. It fakes progress, so the user trusts it less after the first stall.

## 7. copy: a vague error message

Illustrative, not a template.
- Target: the generic error "Ceva n-a mers. Încearcă din nou." on DriveIt's invite screen.
- Evidence:
  - The same text serves at least 2 keys in the string catalogue, `search_failed` and `invite_error_failed` (catalogue read, grade A).
  - The API answer carries an error code that the screen ignores (code read, grade B).
  - 4 of 5 readers could not say what to do next (five-second test, grade C).
- Obvious move rejected: a synonym ("A apărut o eroare"). Same vagueness, new words.
- Chosen move: one message per cause, each saying what happened and what to do, in "tu" form. For a lost connection: "Invitația nu a plecat. Încearcă din nou când ai semnal." Lever: change the promise of the message, not its wording.
- Diff size: 2 new strings with notes in `packages/strings/strings.json`, regenerated; 3 product files map the codes, 40 lines.
- Proof: readers name the next step 5 of 5 after, 1 of 5 before. The Romanian scanner prints no HARD line. 3 judges prefer the after.
- Outcome: BUILT, one catalogue edit reaching iOS, Android and the web.
- Slop version refused: "Ups! Ceva nu a mers" with an emoji. It jokes at a failure, adds an exclamation, and still does not say what to do.

## 8. message: a moved-lesson push

Illustrative, not a template.
- Target: DriveIt's push when a lesson's time changes: "Ședință mutată" / "O ședință din calendar are altă oră."
- Evidence:
  - The payload is `{kind, change, lessonId}` and the text comes from the app's strings (ADR-043, grade A).
  - The text does not say which lesson moved or what to do (copy read, grade B).
  - Tapping opens the calendar, not the lesson (UI test read, grade B).
- Obvious move rejected: put the new time and the instructor's name in the push. Payloads carry IDs only, because they pass through Apple's and Google's servers, and lock screens are seen by others.
- Chosen move: tap opens the moved lesson itself, showing the old time struck through and the new one; the body becomes "Ședința ta are altă oră. Deschide ca să vezi ora nouă." Lever: the push leads to the answer.
- Diff size: 2 strings, deep-link handling on iOS and Android, 4 product files, 80 lines. Push text ships only with an app build.
- Proof: proven offline with the push simulator command and a UI test, no real send. 3 judges, both orders, prefer the after.
- Outcome: PROPOSED, waiting for go.
- Slop version refused: "Atenție! Ședința ta s-a schimbat!" with an alarm emoji. Urgency for a routine change, two exclamation marks, and fear on a minor's phone.

## 9. text: a payment statement PDF

Illustrative, not a template.
- Target: the payment statement PDF a school gives a student.
- Evidence:
  - The total sits at the bottom of the page in body text (capture, grade A).
  - The required line "Acest document nu este chitanță sau factură." must stay word for word (string note, R-16, grade A).
  - 2 of 5 readers named the paid amount in 5 seconds (proxy test, grade C).
- Obvious move rejected: a logo and a colour band at the top. It decorates; the total is still hard to find.
- Chosen move: lead with the total, who paid and the date in the largest type, with the line items below and the required line kept as is.
- Diff size: 1 template file, 30 lines.
- Proof: readers named the amount 4 of 5 after. Judges: 1 of 3 prefers the after, 2 call it the same.
- Outcome: KEPT OLD. NO CLEAR WIN; the after is saved as `alt-1` with the reader results.
- Slop version refused: "Felicitări pentru plată!" across the top. A cheer on a financial document, an exclamation, and it pushes the required line further down.

## 10. prompt: an agent prompt

Illustrative, not a template.
- Target: a helper prompt that reviews screenshots and returns findings.
- Evidence:
  - Baseline on 10 real inputs (3 of them edge cases), 2 runs each: 11 of 20 outputs follow the format (measured, grade A).
  - The one zero-exception rule ("never open a production host") is a sentence in paragraph 4 (read, grade A).
  - 2 outputs broke that rule (measured, grade A).
- Obvious move rejected: add "be careful" and write the rule in capitals. Emphasis does not make a rule enforceable.
- Chosen move: numbered steps, an output contract with fields, 3 diverse short examples, and the zero-exception rule moved out of the prompt into a hook that blocks the command. Lever: structure plus enforcement.
- Diff size: the prompt file and one hook rule; no product files.
- Proof: the same 10 inputs, 2 runs each: 19 of 20 follow the format after, 11 before; 0 rule breaks, because the hook blocks them.
- Outcome: ADOPTED, replaced in place with the old prompt kept in `before/`.
- Slop version refused: a 3-page prompt of rules in capitals with a persona ("You are a world-class reviewer"). Longer, louder, and still unenforced.
