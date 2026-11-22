# Playbook: messages and other text

Read this file when the target's type is `message` (SMS, push, email, a sequence) or `text` (API errors, docs, server-generated PDFs, store text, bulk content). Every one of these is proven offline and never sent.

Contents:
1. When this applies
2. Look
3. Moves
4. Limits
   4.1 What "ship" means here
   4.2 Never
   4.3 Proposal only
5. Proof
   5.1 SMS
   5.2 Push
   5.3 Email
   5.4 Sequences
   5.5 API errors
   5.6 Docs and READMEs
   5.7 Server-generated PDFs
   5.8 Store text
   5.9 Bulk content
   5.10 What the proof page shows
6. Sources

---

## 1. When this applies

| Target | Type | How you see it | Goal |
|---|---|---|---|
| SMS, push, email, a sequence | `message` | Render the message offline | Delivered meaning, with fewer sends |
| API errors, docs, PDFs, store text, bulk content | `text` | Run it, render it, or test it with a fresh reader | Task success for the reader |

- Detect the type from paths and keys. Push keys and worker push code are push. Files the worker renders to PDF are PDFs. Legal texts are proposal only and never edited by the skill.
- These targets are rarely growth surfaces. Use the goal above, and never invent a conversion metric for them. Reason: a made-up metric turns a text fix into a false claim.
- Words on a product screen are type `copy`. A message that a screen also shows takes the checks of both types.

## 2. Look

- Read the message or text where the user meets it: the rendered SMS, the notification on your own simulator, the email in a client view, the API response a client maps, the PDF page, the store field.
- Write 5 to 10 fixed inputs before the change, 2 of them hard cases (house rule). Examples: the longest name, a slot at its longest value, an error with no detail, an empty list, a wrong-language input. Reason: one hand-picked output proves nothing.
- Save them in `evals/` in the work folder. The after uses the same inputs.
- Find what already exists before proposing a mechanism: the sender code, the templates, the notification code, the error map in each client, the doc's type line, the PDF fixture tests. Never propose a mechanism that exists; improve it or pick another.
- Read the project file for its senders, providers, test numbers, privacy rules and open questions on messaging.

## 3. Moves

Bold means new structure or more useful information per message. It never means louder words or more messages. Reason: each extra message costs attention, and often money and consent.
- SMS: the same meaning in no more segments, with the code line last in the autofill form (section 5.1).
- Push: a specific title carrying useful information. Avoid sensitive information, avoid the app name, and avoid several notifications for the same thing. When a title can only be generic, letting the system show the app name can be better (HIG Notifications).
- Sequences: fewer messages that still deliver the meaning.
- API errors: say what went wrong and what to do next, with a stable machine code the client maps to UI text.
- Docs: a fresh reader finishes the page's real tasks, and the page keeps its type.
- Bulk content: better on a judged sample, and accurate against the source.
- Email, PDFs and store text: the same rule; their limits and checks are in section 5.

Sources:
- https://developer.apple.com/design/human-interface-guidelines/notifications
- https://google.aip.dev/193

## 4. Limits

### 4.1 What "ship" means here

For message and store targets, the after is a reviewed change in the repository, proven offline. It is never a send, a publish or a provider console edit. Reason: a send cannot be undone.
- SMS and email: a rendered preview plus a segment, encoding and size count. Never a send.
- Push: a payload test on your own simulator, or a test of the Android app's own notification code. Never a server send.
- Store text: the new text plus a test plan in the work folder. The owner pastes it and starts any experiment.
- An A/B test or a feature flag is a proposal with the sample size fixed in advance. Only the owner turns one on.
- Say plainly when nothing shipped.

### 4.2 Never

- Never send to real numbers or addresses. Use only the test numbers the project file allows, and skip the reserved ones it lists.
- Never use a provider API, a deployment CLI, or a mail or chat connector to "test" a message.
- Payloads carry IDs only: no names, phone numbers, national ID numbers or message text. Reason: push payloads pass through Apple's and Google's servers. The project file cites its own privacy rule.
- Never run a test or start script that reads a real environment file. Prove with pure unit tests, or with tests behind a guard that refuses unless every database URL is localhost. The project file names the guard and the files to avoid.
- Use only your own simulator and emulator, never a device another session holds.
- Never strip diacritics from a message on your own. Reason: it breaks the language rules, and the trade of correctness for cost is the owner's call. Report the segment counts instead.
- Never add a new push type, channel or marketing push. Marketing push needs its own explicit in-app opt-in and an in-app off switch (App Review 4.5.4).

### 4.3 Proposal only

These become a written proposal for the owner, never a change. Reason: each one is a product, legal or provider decision.
- A new message type, channel, sender, template or consent text.
- Anything that reaches users who may be minors. The project file names the open question.
- A sequence (section 5.4).
- A custom provider template. Provider templates (for example Twilio Verify's default language templates) are provider text; a custom one is new copy plus provider setup.
- On-device composition of push text where it needs a new component (iOS: a Notification Service Extension with `mutable-content`).
- An API change to the error response shape, such as a migration to RFC 9457 problem details.
- Legal, medical or safety wording, until the owner or the reviewer the project names checks it.

Sources:
- https://developer.apple.com/app-store/review/guidelines/
- https://developer.apple.com/documentation/usernotifications/unnotificationserviceextension
- https://www.twilio.com/docs/verify/supported-languages
- https://www.rfc-editor.org/rfc/rfc9457.html

## 5. Proof

### 5.1 SMS

- Count encoding and segments with the bundled script; never by hand. Usage: `node ${CLAUDE_SKILL_DIR}/scripts/sms-segments.mjs --help`. Pass the message text as an argument or on stdin. Report the counts before and after.
- GSM-7: 160 characters for one segment, 153 per segment after that. Extension characters (| ^ € { } [ ] ~ \) count 2.
- Any character outside GSM-7 forces UCS-2: 70 characters for one segment, 67 per segment after that. One Romanian letter (ă â î ș ț) is enough. Reason: the switch silently doubles the cost and can split the code across parts.
- The code line is the last line, in the form `@<host> #<code>` (WICG one-time codes).
- Android SMS Retriever needs the 11-character app hash within 140 bytes.
- Gate: the segment count does not rise without a written reason, and the code line still parses.

### 5.2 Push

- If the push text is a key resolved on the device, the copy change ships only with an app build. Say so in the proof.
- iOS proof: `xcrun simctl push <udid> <bundle> payload.json` on your own simulator, by UDID, with the real payload shape the server sends.
- Android proof: run the app's own notification code on your own emulator. Never an FCM send.
- Android shows notification text on one line by default. Android 15 cools down repeated notifications for up to 2 minutes.
- Classify every notification change as transactional or marketing.
- Fail any added word not in the UI language, and any "!", unless the spec has it.

### 5.3 Email

- Render offline at 375 px and at 600 px or wider, light and dark.
- Check client support on caniemail before using a CSS feature. `prefers-color-scheme` has partial support (41.86% on caniemail when checked; read the live figure) and none in Yahoo, AOL or HEY.
- Keep the HTML small. Gmail clips large messages at about 102 KB; this is a practitioner figure, UNVERIFIED, and not a gate.
- Marketing email needs prior consent (ePrivacy Directive Art. 13). The soft opt-in covers an existing customer's similar products, with an opt-out in each message.
- Bulk senders over 5,000 messages a day to Gmail need one-click unsubscribe (RFC 8058).

### 5.4 Sequences

A sequence (onboarding or nurture) is always a written proposal. Reason: more messages need consent, and a sequence is a product decision. It contains:
- fewer messages than before;
- a before and after timeline with the rendered text of each message;
- each message labelled transactional or marketing;
- the consent source and the opt-out for each;
- a stop for users who may be minors, citing the project's open question.

Judge it by fewer sends that still deliver the meaning.

### 5.5 API errors

Score each error on this 8-point rubric (AIP-193):
1. names what went wrong, without implementation details;
2. says what to do next;
3. blames no one;
4. has a stable machine code;
5. the client maps the code to a UI string;
6. the same code means the same thing everywhere;
7. carries no personal data;
8. is documented in the API docs.

Rules:
- Add fields only. Never rename or remove a field or code, or change its type. Reason: every client maps the current shape, so a rename is a breaking change.
- Regenerate the API spec with the project's command, if it needs no database, and diff it against the old one. `oasdiff breaking <old> <new>` does this when installed (tool page not opened, UNVERIFIED; the gate is the rule above, not the tool).
- Tests: pure unit tests, or tests behind the localhost guard (section 4.2).

### 5.6 Docs and READMEs

- Keep the page's type and the project's doc rules. Diátaxis names four types; a project may use fewer. Never edit an accepted decision record to change the decision.
- Fresh-reader task test: write 3 tasks the page must support. Give 3 fresh helpers only the old page and 3 only the new page. Count the tasks done right.
- Pass: the new page wins, and it is not longer without a reason.

### 5.7 Server-generated PDFs

- Render from fixtures, never on staging. Run the localhost guard first. If it refuses because a real environment file is present, render only from a pure fixture test that opens no database, or stop and say so.
- Check every page: A4 is 595x842 pt; all ink is inside the page bounds; fonts are embedded; diacritics render.
- Keep required lines word for word. The project file lists them.

### 5.8 Store text

- Count each field with Python `len()` and write "n / limit". Limits: App Store name 30, subtitle 30, promotional text 170, keywords 100 characters; Google Play title 30, short description 80, full description 4,000 characters.
- Lint for "#1", "best", prices, other brands' names, and emoji in titles. Reason: store review rejects them (App Review 2.3, 2.3.7; Play metadata policy).
- Experiments: Apple product page optimization tests only icons, screenshots and previews, with up to 3 treatments. Google Play store listing experiments test one asset type at a time, with up to 2 variants, and can test descriptions. Both need a live listing.
- Deliver the text and a test plan. Never upload or start a test.

### 5.9 Bulk content

Bulk means more than 20 items: explanations, descriptions, help texts. Reason: a past run rewrote thousands of items after reading "a handful of samples", with no before and after judgement.
- Write the new version to a new field or file. Never overwrite the original.
- Quality: judge a random sample of 20 items, or all of them if fewer. 2 fresh judges, on a model other than the writer's when one is available, see before and after as X and Y in random order per item. Write the reader and the goal into the judge prompt. Each judge answers X, Y or SAME with one reason.
- Pass: the new version wins at least 70% of non-tie votes, and is not longer on average unless the goal is more detail (house rule). Count the votes from the raw replies with a command, never by eye.
- Accuracy: check a random sample of the larger of 30 items or 5% against the source answer key. Report the error rate with the sample IDs. Reason: better and correct are different questions.
- Items with no original are judged alone, for correctness against the source.
- Run the language checks that fit. For content data, export the new field to a `{key: text}` JSON and run the project's scanner on it.
- Start parallel writers only after the sample passes, within the helper caps: 8 at once when the 1-minute load is under 18, 4 at 18 to 36, 2 above 36 (house rule).

### 5.10 What the proof page shows

- The fixed inputs, then two text columns per input (stacked on a phone), with a word-level diff.
- No screenshots of chat windows.
- The judge tally in one line, for example "After 7, tie 2, Before 1".
- The counts that apply: segments and encoding, field lengths, rubric scores, task results, error rate.
- Every effect tagged MEASURED, PROXY or HYPOTHESIS.

Sources:
- https://www.twilio.com/docs/glossary/what-is-ucs-2-character-encoding
- https://en.wikipedia.org/wiki/GSM_03.38
- https://wicg.github.io/sms-one-time-codes/
- https://developers.google.com/identity/sms-retriever/verify
- https://developer.apple.com/design/human-interface-guidelines/notifications
- https://developer.android.com/develop/ui/compose/notifications
- https://www.caniemail.com/features/css-at-media-prefers-color-scheme/
- https://www.caniemail.com/scoreboard/
- https://shkspr.mobi/blog/2019/05/102kb-ought-to-be-enough-for-any-email/ (UNVERIFIED as a Google rule)
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32002L0058
- https://support.google.com/a/answer/81126
- https://google.aip.dev/193
- https://developers.google.com/tech-writing/error-messages
- https://github.com/oasdiff/oasdiff (UNVERIFIED, not opened)
- https://diataxis.fr/
- https://developer.apple.com/app-store/product-page/
- https://developer.apple.com/app-store/product-page-optimization/
- https://support.google.com/googleplay/android-developer/answer/9898842
- https://support.google.com/googleplay/android-developer/answer/6227309
- https://developer.apple.com/app-store/review/guidelines/
- https://arxiv.org/abs/2306.05685

## 6. Sources

Shared by every section of this playbook:
- https://developer.apple.com/app-store/review/guidelines/
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
