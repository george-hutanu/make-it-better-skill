# Playbook: copy and UI text

Read this file when the target's type is `copy`: the words on a screen, page or panel, including accessible names. Messages, docs, API errors, PDFs, store text and bulk content are types `message` and `text`, not `copy`.

Contents:
1. When this applies
2. Look
   2.1 The copy audit
   2.2 Decision points and the lever
   2.3 Capture
3. Moves
   3.1 What a bold copy move is
   3.2 Candidates and angles
   3.3 Tone by moment
   3.4 Honest copy rules
4. Limits
   4.1 One source and the ripple
   4.2 Fixed voice and terms
   4.3 Never-touch copy
   4.4 Claims ledger
   4.5 Slop words and shapes
   4.6 Language gate
   4.7 Romanian
5. Proof
   5.1 Proof level and claims
   5.2 Blind readers
   5.3 Fit at real size
   5.4 Microcopy rules
   5.5 The proof sheet and the gates
6. Sources

---

## 1. When this applies

- The change is to words the user reads or hears in the product: titles, buttons, labels, empty, error and disabled states, helper text, accessible names (`*_spoken` keys, `aria-label`).
- The goal is the decision the words carry, not how the words look. Reason: a synonym swap that changes no action is effort with no effect.
- A target that mixes copy with layout or motion takes the type of the one change you pick, and adds this file's gates whenever that change touches text.
- The project file names the string catalogue, the voice document, the glossary, the scanners and the never-touch strings. Without a project file, find them in the repository before writing a word.

## 2. Look

### 2.1 The copy audit

Do the audit before any idea, and save it in AUDIT.md. The new copy is a diff against it. Reason: copy rewritten from a screenshot misses the key, the spec, the slots, the states and the other places that quote the text.

1. List every text on the target in every state: loading, empty, error, offline, success, disabled. For each, write its key, its note, its character count and its word count. Command: `rg -n '<key_prefix>_' <string catalogue>`, plus the view file.
2. For each text, find every place that quotes it: `rg -F -l "<text>" -g '!node_modules' -g '!*.xcstrings'`. Hits in generated files (for example generated `strings.xml` or `strings.ts`) are generated output, not extra places to edit.
3. List each `{slot}` and its longest realistic value.
4. Write the one decision the screen asks for, and the words that carry it.

### 2.2 Decision points and the lever

- List the target's decision points. A decision point is where users commit (sign up, book, pay, invite, install) or give up (an empty, error, blocked, paywall or permission state).
- Rate each one's doubt as severity in the common problem score in AUDIT.md (severity times reach times goal fit). Reason: one score ranks every problem, whatever scan found it.
- Pick the lever from the top 3.
- Write the metric that would show an effect, and whether the project has it. The project file says which analytics exist. Never invent a metric the project cannot read.
- A hero title is a lever only on a page whose job is a click. Reason: the most visible text is often not where users decide or drop off.

### 2.3 Capture

- Capture the before on the device or page at real size, in every state the audit lists, light and dark, at default text and the largest text size (AX5 on iOS, font scale 2.0 on Android, 200% zoom and 320 px reflow on the web).
- Also capture the smallest supported phone. The project file names it; without one, use 375x667 pt on iOS, 360 dp wide on Android and 320 CSS px on the web (house rule).
- Fill every `{slot}` with its longest realistic value, and use real strings from the catalogue, never lorem ipsum or English placeholders. Reason: long words and long names are where copy breaks.

Sources:
- https://www.nngroup.com/articles/empty-state-interface-design/
- https://developer.apple.com/help/app-store-connect/manage-app-accessibility/larger-text-evaluation-criteria
- https://developer.android.com/about/versions/14/features

## 3. Moves

### 3.1 What a bold copy move is

A copy idea counts as bold only if it changes what the user understands or does at a decision point. It does at least one of these:
1. Answers a different question: a feature name becomes an outcome ("Programări" becomes "Programează prima ședință").
2. Turns a dead end into a next step: an empty, error, blocked or disabled state gains the one action out.
3. Moves the decision into the control: the explanation paragraph goes, because the button now says what happens ("Trimite codul la 07xx xxx xxx").
4. Removes a doubt that stops people: price, time, what happens next, what is free, what can be undone.
5. Rewrites a whole flow around one idea, on every platform at once, inside the project's fixed voice and terms.

Not bold: synonym swaps, extra adjectives, exclamation marks, emoji, a slogan. A doubt that stops people is answered at the point of worry, not in a paragraph above it.

### 3.2 Candidates and angles

- Write the candidate lines directly in the UI language. Never translate an English draft. Reason: translated drafts carry calques and English word order.
- Write 12 lines across 6 angles, 2 each: outcome; a specific number or fact; a removed doubt; the next step; a question; a plain instruction. The 12 lines match the Small idea count.
- Drop a line before it becomes a card if it fails any of these 4 checks (house rule):
  - it changes the user's next action;
  - it is true and checkable;
  - it fits the space at the largest text size;
  - it matches the project voice.
- The surviving lines go through the normal cards, rubric and blind judges. Keep every line in IDEAS.md.
- Read each new line aloud and cut any word that can go. Reason: Apple's writing guidance says to read your writing out loud when in doubt.
- Headline test: the line names the category or the outcome, and the audience. Swap in a competitor's name; if the line is still true, it is generic and you rewrite it. The line under a headline adds a fact and never repeats the headline.

### 3.3 Tone by moment

- Set the changed text on NN/g's 4 tone dimensions for the moment it appears in: formal to casual, serious to funny, respectful to irreverent, matter-of-fact to enthusiastic.
- Money, errors, consent, minors, deletion and exams: serious, respectful, matter-of-fact, never funny. Reason: humour at a stressful moment reads as not caring.
- A first booking, a passed test or a finished step may be warmer. It still gets no exclamation mark unless the spec has one; the project file says whether the product uses them at all.
- Write the 4 positions in the brief, and have the readers in section 5.2 rate them.

### 3.4 Honest copy rules

- The button says what happens: a verb plus an object. Never "Continue" or "OK" on a pay control. Reason: a pay button with a vague label is a trick-wording pattern.
- No double negatives. No question whose "yes" means "no".
- Every number shown is true when it is shown and comes from data.
- No guilt, fear or shame in decline or error copy.
- Price, renewal and who is paid sit in the same block as the pay button.

Sources:
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/writing.json
- https://www.nngroup.com/articles/empty-state-interface-design/
- https://www.nngroup.com/articles/tone-of-voice-dimensions/
- https://www.deceptive.design/types

## 4. Limits

### 4.1 One source and the ripple

Product text is in the product's UI language and lives only in the string catalogue. The project file names the catalogue, its regenerate command and its UI-text check.
- Never type text into a screen. Never edit a generated catalogue; regenerate it with the project's command.
- Gate: the project's UI-text check exits 0 after regeneration.
- Each new catalogue entry gets a note naming the story or spec and the element, if the project's catalogue uses notes.

The ripple ships in the same commit. Reason: if one copy of a text stays old, the screens, docs and tests disagree.
- Every hit of the old text outside generated files is updated, or listed with a reason.
- Every accessible name that contains the text is updated, and still contains the visible label, best at its start. Reason: WCAG 2.5.3 Label in Name requires that the accessible name contains the visible text; putting it first is best practice.
- Docs that quote the text (the spec, the screen inventory, gesture docs) change with it.
- If the screen appears in the store screenshots, write "retake needed".
- Flag every QA script or UI test that taps an element by its text.
- A new string has the same tone and length class as its neighbours.
- Commit and status rules follow the project.

### 4.2 Fixed voice and terms

Voice and terms are fixed inputs, owned by the owner. Rewrite around one idea, inside the fixed voice; never re-voice a flow. Reason: a new tone (jokey, formal, new names) is a product decision, not a copy fix.
- Read the project's style rules, glossary and open questions before writing.
- Use the project's form of address everywhere. Never mix forms on one surface.
- Use glossary words only.
- A new term, a renamed feature, or a voice for a surface with no written voice is an owner decision. Stop and ask, and deliver the change as a proposal.
- Do not fight a consistent pattern. If the guidelines say one thing and the product says another in many texts, changing that is a decision, not your bold change.
- With no voice document: count the forms of address in the catalogue, follow the majority, and never mix.

### 4.3 Never-touch copy

These texts are never the bold change. Report an idea for them as a proposal to the owner. Reason: their wording is fixed by law, a licence, a provider or an open decision.
- Official, licensed or rule-checked content: exam questions, answers, explanations, theory texts, rule wording.
- Legal text, consent, privacy and terms. These are proposal only, never edited by the skill.
- Required disclosures, such as what a subscription gives for its price, its length and its renewal line (App Review 3.1.2(c)). Clearer is allowed; shorter, hidden or vaguer is not.
- Text owned by a provider or the OS: payment pages, store sheets, permission dialog chrome, map attribution. The product's own message about a provider failure may change.
- User-entered data and names.
- Any text tied to an open owner question.
- The project file lists the project's never-touch strings and files.

If every lever on the target is never-touch, pick another text on the same target.

### 4.4 Claims ledger

Fill the "Claims ledger" section of PROOF.md. Reason: bold conversion copy promises things ("in 30 seconds", "free", "without signal", "any time") that the product may not keep.
- One row per factual claim in the new copy (a number, a time, a price, "free", "without signal", "any time", "safe"): the claim; the source that makes it true (a spec line, code path or config value); the states where it is false.
- A claim with no source, or false in any shipped state, is removed or narrowed.
- Never add prices to store metadata (App Review 2.3.7).
- Never invent social proof.
- Every claim on a public page traces to a shipped feature in the project's feature list and to a decided question.

### 4.5 Slop words and shapes

These are banned in new text unless the spec already has them. Reason: they are the tells of machine-written copy, and naming them works better than "avoid the AI look".
- Words, English: unlock, elevate, seamless, effortless, supercharge, revolutionize, game-changer, journey, empower.
- Words, Romanian: see section 4.7.
- Shapes: three items where two or four are true; a headline and subline that say the same thing; "not just X, but Y"; em dashes in UI text; exclamation marks; emoji; "Oops"; a cute error; fragments. Like. This.
- Claims: any number, testimonial, award, "the best" or speed claim that code or real data cannot back.
- Pressure: confirmshaming, fake urgency, a hidden way out.
- Length: never longer than the old text unless length is the point. Short sentences and plain words; try to split any sentence over 25 words (GOV.UK).

How to check:
- Check only added lines: `git diff -U0 -- <string files> | rg '^\+' | rg -i '<ban list as regex>'`.
- Count words not in the UI language, "!" and emoji yourself. Reason: a language scanner may mark these as soft warnings only.
- A hit in the added lines fails the change.
- Old hits are not yours to fix unless they are the chosen lever and no approved spec quotes them. The project file lists approved exceptions.
- Bans count: 0 new tells. A shipped after with 3 or more tells in total, old ones included, fails and is reported.

### 4.6 Language gate

Run the gate before you show any after. Reason: an unchecked string fails the project's own QA on the next run.
- Find the project's own linters and style guide first. The project file names the commands.
- With none, apply 4 kinds of checks yourself: characters, punctuation, case and plurals.
- A scanner that reads a `{key: text}` catalogue needs loose text exported to that shape first.
- Run the scanner before and after. It prints 0 hard faults after. Diff the soft lines; every new soft line is fixed or given a reason.
- Web pages: run the project's in-page scan if it has one; every fault count is 0. The page keeps its `lang` attribute.
- Abbreviations and signs get a spoken form in the accessible name.
- Test the longest real string, never a short sample.

### 4.7 Romanian

These are language rules, so they apply to any product whose UI language is Romanian. The project file adds its scanner, its voice and its glossary.

Characters and punctuation:
- ș and ț with a comma below (U+0219, U+021B, U+0218, U+021A), never the cedilla forms ş ţ Ş Ţ (U+015F, U+0163, U+015E, U+0162). Reason: the cedilla forms are a legacy encoding error.
- â inside a word, î at the start or end of a word, and î after a prefix (reîncarcă).
- Quotes „…”. The ellipsis character … rather than three dots.
- Sentence case. Days and months are lower case.
- 24-hour time. Numbers as 1.234,56 lei.
- Every text keeps its diacritics. Never strip them, in the UI or in an SMS. Reason: a text without diacritics is wrong Romanian; the cost trade for SMS is the owner's call.

Plurals with "de":
- Numbers from 20 up take "de" (20 de ședințe), except when the last two digits are 01 to 19 (101 ședințe, 119 ședințe; 120 de ședințe).
- Test every new count text at 0, 1, 2, 19, 20, 21, 100, 101, 119 and 120 (house rule).

Form of address:
- Pick the project's form and use it everywhere: either "tu" with the singular imperative ("Programează", "Încearcă din nou"), or the polite plural. Never a plural verb to one reader in a "tu" product.
- Microsoft's Romanian style guide uses plural verb forms for buttons and keeps "dvs." for legal text. A project rule overrides it.
- The noun style with a long infinitive ("Adăugare comentariu") is a voice choice; follow the project.
- Avoid calques such as "face sens". Reason: they mark a text as translated.

Slop words, Romanian (proposed list; the owner may edit it): Descoperă, Deblochează, Transformă, Experiența ta, Călătoria ta, fără efort, fără bătăi de cap, la un click distanță, totul într-un singur loc, simplu și rapid, Hai să…, Ești gata să…?, revoluționar, perfect. Romanian shapes: "nu doar X, ci și Y"; "Ups".

Sources:
- https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
- https://developer.apple.com/app-store/review/guidelines/
- https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
- https://www.deceptive.design/types/confirmshaming
- https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/
- https://en.wikipedia.org/wiki/S-comma
- https://download.microsoft.com/download/9/c/d/9cd86a60-685a-477f-9286-a610addd10e8/ron-rou-StyleGuide.pdf (4.1.5, 4.1.11, 4.1.16, 4.1.17, 5.5.2)
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/writing.json

## 5. Proof

### 5.1 Proof level and claims

Name the proof level in PROOF.md, and tag every effect MEASURED, PROXY or HYPOTHESIS. Reason: copy is the easiest place to claim a lift nobody measured.
- A live A/B test is the only proof of a conversion effect. It needs enough traffic: n per arm = 16 x p(1 - p) / d^2, with p the baseline rate and d the absolute lift. A 30% baseline and +3 points needs about 3,733 per arm; a 10% baseline and +1 point needs 14,400. If n needs more than 4 weeks of current traffic (house rule), the test is not possible; say so. Fix n before starting and never stop early.
- The skill never starts a test. A test is a proposal for the owner.
- Store experiments: Google Play store listing experiments can test descriptions. Apple product page optimization tests only icons, screenshots and previews. App Store promotional text (170 characters) changes without a new app version. The owner pastes store text and starts any experiment.
- Blind readers (section 5.2) are an agent test: PROXY, "agent test, not user research".
- Objective deltas are MEASURED: words, characters, lines at the largest text size, words per sentence, taps, the first 2 words of each label.
- The report says "predicted, not measured" for any business effect, and names the metric and the n that would prove it. Assume a new idea has at most about a 1 in 3 chance of improving its metric, less in a mature product (Bing reports about 15%). Reason: most tested ideas do not move their metric.

### 5.2 Blind readers

This is the five-second proxy test, applied to copy on one screen or flow.
- Before showing either version, freeze the expected answers in HYPOTHESIS.md part 1, for 3 questions in the UI language: Where are you? What is this screen for? What happens if you press the main button? (In Romanian: "Unde ești?", "La ce folosește ecranul?", "Ce se întâmplă dacă apeși butonul principal?")
- Readers per version: 3 on Small, 5 on Medium and Large. Each is a fresh read-only helper with one ordinary persona from the project file (for example a first-time user, a returning user, an expert user, a parent).
- Each reader sees both screenshots, labelled A and B in random order, never "old" and "new".
- Ask the 3 questions for each version, then: "Which would make you act, and why? Quote the words."
- Score right answers per version (3 per reader).
- Pass: the after's total is higher, and it is lower on no question. The main-action question is one of the 3, so a loss there fails.
- Report it as "simulated readers, hypothesis". Reason: synthetic users are good for hypotheses only, and the builder always prefers its own words.
- With real people (the owner or testers), offer a cloze test (every 6th word blanked; 60% or more correct counts as understood) or a highlighter test (green raises confidence, red lowers it). Never run a cloze test on a model.

### 5.3 Fit at real size

Render the after on the smallest supported phone at default and largest text, light and dark, with every `{slot}` at its longest realistic value. Reason: a punchier headline that wraps to 4 lines on a small phone is not better. Pass only if (house rule):
- 1 or 2-word buttons and labels stay on one line;
- a title has at most 2 lines and never ends with one word alone;
- nothing is cut off with "…";
- a number and its unit, a time or a price never splits across lines;
- no new text is longer than the old one, unless length is the point.

Store and metadata fields: count with Python `len()` and write "n / limit".

For a translated product, plan for growth: strings up to 10 characters can grow 200% to 300% in translation (IBM, via W3C). Test with Android's `en-XA` pseudolocale. Xcode's double-length pseudolanguage is UNVERIFIED and is not a gate.

### 5.4 Microcopy rules

Every new text passes these:
- A button or link is usually a verb naming the result ("Trimite codul", not "OK" or "Da").
- "Continue" is fine for a flow step if it is used the same way throughout (HIG). It is never the label of a pay control.
- The safe choice never uses the destructive verb.
- The first 2 words (about 11 characters) of a label, row or link carry the meaning. Reason: users scan the start of a line.
- An error sits next to the problem, says what is wrong and what to do ("Numărul are 9 cifre după +40", not "Număr invalid"), keeps what was typed, blames no one, shows no code and no "Oops", and appears when the user leaves the field or submits.
- An empty state says why it is empty, what will appear, and offers one button that fills it.
- A disabled control: the screen says why.
- Sentences: try to split any over 25 words. One idea per screen, the most important fact first. Reason: users read about 20% of the words on a page.

### 5.5 The proof sheet and the gates

PROOF.md and the proof page show:
1. Before and after side by side on every platform where the text appears, on the smallest phone, at default and largest text, light and dark.
2. A table: key, old, new, characters, words, lines at the largest size.
3. The reader scores, with the proof level.
4. The language gate output, last lines quoted.
5. The claims ledger.
6. Considered: 3 to 5 rejected finalists, one line each. The other lines stay in IDEAS.md.

The owner reads the UI language natively. List each changed text as old -> new with its key, readable in under a minute. This list goes with the spec the owner approves before code; it is not a separate question.

A copy change is one change when it is one idea, even across several keys. It ships on every platform twin at once, and on the web wherever the text appears.

Gates for a copy after:
- The blind pairwise judges pass the win rule on the touched pairs.
- The blind readers pass (section 5.2).
- The fit check passes (section 5.3).
- The language gate shows 0 hard faults and no unexplained new soft lines (section 4.6).
- The slop check finds 0 new tells (section 4.5).
- Every claim has a source (section 4.4).
- The project's UI-text check exits 0 (section 4.1).

Sources:
- https://www.evanmiller.org/how-not-to-run-an-ab-test.html
- https://ai.stanford.edu/~ronnyk/ExPThinkWeek2009Public.pdf (the one-third split is UNVERIFIED; not a gate)
- https://blogs.bing.com/search-quality-insights/2013/08/08/large-scale-experimentation-at-bing
- https://developer.apple.com/help/app-store-connect/create-product-page-optimization-tests/overview-of-product-page-optimization
- https://support.google.com/googleplay/android-developer/answer/6227309
- https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information
- https://www.nngroup.com/articles/synthetic-users/
- https://www.nngroup.com/articles/cloze-test-reading-comprehension/
- https://userresearch.blog.gov.uk/2014/09/02/a-simple-technique-for-evaluating-content/
- https://www.w3.org/International/articles/article-text-size.en
- https://developer.android.com/guide/topics/resources/pseudolocales
- https://help.apple.com/xcode/mac/current/en.lproj/dev499a9529e.html (UNVERIFIED)
- https://www.nngroup.com/articles/error-message-guidelines/
- https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/
- https://www.nngroup.com/articles/how-little-do-users-read/
- https://alistapart.com/article/inline-validation-in-web-forms/

## 6. Sources

Shared by every section of this playbook:
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/writing.json
- https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/
- https://www.w3.org/TR/WCAG22/
