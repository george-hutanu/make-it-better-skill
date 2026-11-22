# Conversion diagnosis kit

Read this file when the target has an action a person can take: a landing page, a store page, sign-up, a paywall, a booking, an invite, an empty state, a form or any ask. It tells you how to name the action, find where people leak, pick an honest lever, and write a conversion hypothesis you can prove now.

Contents:
1. Triage: is this a conversion target?
2. Name the conversion
3. Metric by surface
4. Score the leaks
5. Ability and prompt
6. Forces of progress
7. Teardown and ranking
8. Decision points and the end screen
9. Levers: honest and banned forms
10. Cards and the conversion check
11. The conversion hypothesis
12. Forms, sign-in and checkout
13. Decision screens: symmetry checks
14. Never a reason

---

## 1. Triage: is this a conversion target?

Write one line in AUDIT.md: is the target an acquisition surface, a consumer screen, or an expert tool? Reason: "improve conversions" with no named action makes you polish what is visible and prove nothing.
- Acquisition or consumer screen with an action: use this whole file.
- Expert tool (an admin or staff panel): the goal is task time, steps and errors, not conversion. Skip the leak table. A visual change counts only if it also cuts time, steps or errors, or fixes a real platform or accessibility break.
- A target with no action (settings, a brand page): the goal is task success or the look. Use the visual rubric instead of this file.

Sources:
- https://www.nngroup.com/articles/complex-application-design/

## 2. Name the conversion

Write these lines before any idea. Reason: you cannot rank problems or prove a result against a goal you never wrote down.
- Audience and job: one role, from the roles the project file lists, and what that person is trying to get done here, in their own words.
- Primary action: the one action that counts as success. One per screen. Two equal primary actions are already a finding.
- Next macro step it feeds: for example sign-up, first value, first booking, a subscription or an invite sent.
- Goal metric, its source and its baseline (a number and its source, or "unknown" and why). If no source can measure it, write "not measurable here" and name the proxy you will measure now (section 3).
- Guardrail: one number that would rise if the change pushed people against their interest. Examples: a quick undo or back after the main tap, cancellations, refunds, support messages, error rate, decline rate, time to cancel, an accessibility failure count.
- Symmetry test: if the user fully understood the change, would they thank you? If they would feel tricked, the goal is wrong.

Never add analytics, events, IDs, flags or A/B tests to measure a change. Write the measurement as a proposal for the owner. Reason: tracking is a privacy and product decision, not a design one.

Sources:
- https://behaviormodel.org/
- https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/
- https://www.nngroup.com/articles/success-rate-the-simplest-usability-metric/

## 3. Metric by surface

Look up the target's row. The project file says which analytics exist; many products can measure only the proxy.

| Surface | Goal metric | Where it is read | Proxy you can measure now |
|---|---|---|---|
| Landing or acquisition page | taps on the primary action | web analytics, if any | five-second answers; primary action in the first phone viewport; steps to the action |
| Store page | product page conversion (impressions to downloads) | App Store Connect App Analytics, Play Console | five-second answers on the first 1 to 3 screenshots |
| Sign-up or login | completions | per-user product analytics, if any | screens, taps, typed characters and seconds to home |
| Activation | first value moment per role | product analytics | taps, screens and seconds from first open to value |
| Permission prompt | opt-in rate | aggregate counts, if kept | when and where the prompt appears; prompts before value (target 0) |
| Paywall or purchase | purchases or trial starts per view | store reports | disclosures present; steps; close visible |
| Empty state | the primary action taken | analytics | steps to the action |
| Retention or notifications | D1 and D7 returns, push opens | per-user analytics only | often none: write "not measurable here" |
| Ratings | average and count | store | when the prompt fires |
| Expert tool | task time, steps, error chances, task success | often none | KLM estimate, scripted task runs |
| Copy | the decision at that point | none | blind reader answers, length, first two words |
| Prompt or skill | pass rate on fixed inputs | eval run | the same |
| Speed | tap to useful content | none | median of timed runs (5 locally, 3 at most on shared staging) |
| Look only (brand page, illustration) | none | none | the visual rubric and blind pairwise judging |

For store text, the live metric is App Analytics conversion after a release. Apple's Product Page Optimization tests icons, screenshots and previews only, not text. Do not paste push opt-in benchmarks into a report; the published figures could not be verified.

Sources:
- https://developer.apple.com/app-store/product-page/
- https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/

## 4. Score the leaks

Fill one row per factor. Each cell names the exact element on screen and its evidence ID. Score each row 0 to 2 (0 = leaks badly, 2 = no leak).

| Factor (weight) | Question |
|---|---|
| Motivation fit (4) | Is this the audience that wants the outcome, arriving when they want it? (Usually set by the entry point, not the screen.) |
| Value proposition (3) | Within 5 s, can they say what they get and why it beats their current way? |
| Relevance (2) | Does it match what they expected when they arrived (store, link, previous screen)? |
| Clarity (2) | Is there exactly one obvious primary action, labelled with the outcome? |
| Friction (2) | How many fields, taps, decisions, waits and screens to the primary action? |
| Anxiety (2) | Cost, commitment, privacy, being judged, a mistake: is each answered at the point of worry? |
| Distraction (1) | What competes with the primary action? |
| Urgency (1) | Is there a real, true reason to act now? Never invent one. |

Leverage = weight x (2 - score). Aim at the highest-leverage row the change can move, and name that row in the hypothesis. The motivation, value, friction and anxiety weights follow MECLABS; the relevance, clarity, distraction and urgency weights are this skill's own ordering (house rule). Neither is a formula for a conversion rate; MECLABS itself says its heuristic is not an equation to solve. Leverage is a diagnostic inside the conversion lens and does not replace the problem score in section 7.

Sources:
- https://conversion.com/?p=4613
- https://marketingexperiments.com/?p=15121
- https://www.ama.org/publications/MarketingNews/Pages/how-to-consistently-increase-conversion.aspx
- https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/

## 5. Ability and prompt

Write one line each (Fogg: behaviour happens when motivation, ability and a prompt meet). Motivation: is it present? Ability: what is scarce now: time, money, physical effort, mental effort or routine? Prompt: is there a clear trigger at the moment they are able and motivated?

If motivation is already there, the change must raise ability (a smaller action, a tool, pre-fill, a default) or fix the prompt (its timing or placement). Do not add persuasion copy to a screen whose problem is effort. Reason: more pressure on a hard task raises anxiety, not completions. Training (tutorials, coach marks) is the weakest fix.

Sources:
- https://behaviormodel.org/
- https://behaviormodel.org/ability/
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/onboarding.json

## 6. Forces of progress

Write one line each for the audience: push (what is wrong with their current way), pull (what draws them to this), anxiety (what worries them about switching) and habit (what keeps them where they are). Source each line from evidence, or mark it "assumption". The project file names the known alternatives people use today.

A bold change usually weakens anxiety or habit rather than adding pull. Reason: most pages already shout about the pull; the unanswered worry is what stops people.

Sources:
- https://jobstobedone.org/the-four-forces/
- https://hbr.org/2016/09/know-your-customers-jobs-to-be-done

## 7. Teardown and ranking

The conversion lens is one of three independent lenses: usability (Nielsen's 10 heuristics), conversion (sections 4 to 6) and platform and craft. On Medium and Large, each lens is a fresh read-only helper given only the evidence files and the goal lines. Each returns up to 8 problems: element (screen and label), observed value, evidence file, heuristic and severity.

Rank every problem with the one shared score: severity 0 to 4 x reach 1 to 3 x goal fit 1 to 3, maximum 36.
- Severity uses Nielsen's labels, judged on impact and persistence only. Frequency goes into reach.
- Reach: 1 under 10% of visits, 2 from 10 to 50%, 3 over 50% or on the first-run path. Mark "est." without usage data. A problem two lenses found gets +1 reach, capped at 3.
- Goal fit: 1 off the path, 2 on the path, 3 blocks the goal.
- A problem with no evidence file scores 0. A severity-4 problem on the goal path is P1 whatever its score. The change attacks P1 or P2 and says so.

The bands and the 36-point scale are this skill's own (house rule). One evaluator finds about 42% of major and 32% of minor problems, which is why the lenses run independently (NN/g).

Audit words: do not write "clean", "modern", "sleek", "pop", "cluttered", "intuitive", "engaging" or "user-friendly" unless a measured fact sits next to the word. Delete any problem that would be true of any app. Keep what you saw apart from what you infer. Reason: vague lines fit every screen and point to no change.

Sources:
- https://www.nngroup.com/articles/ten-usability-heuristics/
- https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/
- https://www.nngroup.com/articles/usability-problems-found-by-heuristic-evaluation/
- https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/
- https://www.nngroup.com/articles/ux-expert-reviews/

## 8. Decision points and the end screen

List the points where the user commits or gives up: sign-up, book, pay, invite, install, and the empty, error, blocked, paywall and permission states. Score each with the shared score: doubt at that point counts as severity, and how many people reach it counts as reach. A hero title is a lever only on a page whose job is a click (a landing or store page).
- Also capture the worst moment (an error, a long wait, a failed result) and the last screen of the main flow. Reason: people remember the peak and the end of an experience more than the average.
- The end screen passes when it states the result in one line, offers exactly one next step, and makes no ask the user did not start.

Sources:
- https://pubmed.ncbi.nlm.nih.gov/15614141/
- https://ius.uzh.ch/dam/jcr:5ae9adc9-61ec-4174-b37c-4b752f36c23b/Kahnemann%20et%20al.%20-%20When%20More%20Pain%20is%20Preferred%20to%20Less%20(1993).pdf

## 9. Levers: honest and banned forms

The change names its lever and its row here. A change that needs the banned form is dropped. Reason: a trick that lifts a number against the user's interest fails the symmetry test and raises the guardrail.

| Lever | Honest form | Banned form |
|---|---|---|
| Goal gradient, endowed progress | Show real progress toward the user's own goal; count steps already done | A fake head start; progress that resets |
| Peak-end | Design the success moment and the end screen | An ask on the end screen; a celebration that leads into an ask |
| Defaults | Default to the choice the user would likely make, reversible | Preselected paid or data-sharing options |
| Loss framing | Name a real cost of not acting | Threats; streak-loss warnings |
| Social proof | Real, current, dated and sourced numbers | Invented or filtered proof |
| Reciprocity and timing | Value first, ask after | An ask before first value |
| Fewer choices | Remove options the user must compare, only when they compare many similar ones | Hiding options the user needs |
| Commitment | Let the user set their own goal | Nagging; new stored data without a privacy review |

A new stored field (for example a target date the user sets) is a data change. In a project with open data or privacy questions it becomes a proposal.

Sources:
- https://pubmed.ncbi.nlm.nih.gov/15614141/
- https://behaviormodel.org/
- https://econpapers.repec.org/RePEc:oup:jconrs:v:37:y:2010:i:3:p:409-425

## 10. Cards and the conversion check

On a surface with an action, spread the cards over at least 5 different levers: remove a step, change the default, reorder, reframe the message, show proof or trust, hierarchy, a neglected state, feedback or motion, removal (house rule). At least 2 cards change what the user does, not only how it looks. The size table still sets the card counts.

Score each card yes = 1 on this list (PXL-style yes or no answers, maximum 9): targets the top leverage row; sits on the primary path; answers an evidence item graded A to C; a new visitor notices it within 5 s (counts 2); adds or removes an element or step rather than restyling one (counts 2); changes the first 10 s; can be built and proven in this run.

Record the score on the idea card. It informs the scorers' Impact and Evidence lines; the 50-point rubric still decides the shortlist. Do not score a card down because it needs an owner decision: record the gate. Keep the losers in the log. Reason: yes or no answers are harder to inflate than 1 to 10 guesses, and this list rewards removing a step over restyling.

Sources:
- https://growthmethod.com/pxl-framework/

## 11. The conversion hypothesis

HYPOTHESIS.md part 1 and part 2 carry these lines for a conversion target:
- Because we saw [evidence IDs], we believe [change] for [audience] on [target] will move [metric] from [baseline or unknown] to [at least X] within [window], because it reduces [leak row or force]. It failed if [observable result].
- Guardrails that must not get worse: two nearby metrics (refunds, cancellations, withdrawn requests, support messages, error rate, accessibility checks).
- Proxy proof now: the proxy from section 3 and its expected answer.

Every predicted effect carries the claim tag HYPOTHESIS until it is measured. A predicted lift above 20% relative needs evidence graded A or B. A predicted or observed lift above 20% from a small change triggers an error hunt first (Twyman's law: a surprising number is usually a mistake).

Sources:
- https://growthmethod.com/hypothesis-kit/
- https://developer.harness.io/feature-management-experimentation/use-fme/experimentation/setup/experiment-hypothesis.md
- https://en.wikipedia.org/wiki/Twyman%27s_law

## 12. Forms, sign-in and checkout

Count before you restyle. Reason: field count hurts completion far more than looks, and an agent judging by eye restyles a form instead of shortening it.
- Count the required fields; report the count before and after. Remove, derive, default or postpone every field the next step does not need. Baymard: most checkouts need about 8 fields, the average in 2024 was 11.3, and field count matters far more than step count. This is checkout data; for other forms it is an extension.
- Labels are visible and outside the field, never placeholder-only. One column. One or two optional fields at most, marked. Format rules shown before typing.
- Use the right input type and autocomplete value (`tel`, `name`, `email`, `one-time-code`; on iOS `textContentType` `.oneTimeCode`). Allow paste (WCAG 3.3.8).
- Errors sit next to the field, name the fix, are tied to the field and announced, use more than colour, and keep the input. Baymard found that 98% of sites use generic error messages and 31% have no inline validation.
- Validate when the user leaves a field, or when a fixed-length field is full. Never validate while someone types a first answer. Once an error shows, update it on every keystroke so it clears as soon as the input is valid.
- Never ask again for data already given (WCAG 3.3.7). Help sits in the same place on every step (3.2.6). Offer review, fix or undo before a booking or payment is final (3.3.4). The keyboard or a sticky bar never hides the main action (2.4.11).
- Show the total cost and what happens next before the commit button. Answer anxiety at the point of worry: a privacy line under the phone field, "you can cancel any time" next to subscribe, and what the other party will see next to a request button.
- Do not force account creation before value when the app has no significant account-based features (App Review 5.1.1(v)). The project file lists the flows to check and the project's QA lines for them.

Sources:
- https://baymard.com/blog/checkout-flow-average-form-fields
- https://baymard.com/research-articles/adaptive-validation-error-messages
- https://baymard.com/research-articles/inline-form-validation
- https://www.nngroup.com/articles/web-form-design/
- https://www.nngroup.com/articles/form-design-placeholders/
- https://www.w3.org/TR/WCAG22/
- https://developer.apple.com/app-store/review/guidelines/

## 13. Decision screens: symmetry checks

Run these on any change to an ask, consent, paywall, rating or decline. Record each as pass or fail with a measured value. Reason: most harm from conversion changes comes from asymmetry (yes easy, no hard), and by eye you miss a decline link drawn at half the accept button's contrast.
- Accept and decline are the same control type and the same height. Decline text contrast is at least 4.5:1, and decline is never hidden, below the fold or timed. The decline label is neutral and says what happens.
- Undo, cancel, unsubscribe or withdraw takes no more taps than doing the thing. No repeat ask after a "no" in the same session.
- Ratings go only through the system prompt. Apple shows it at most 3 times in 365 days; leave a week or two between asks.
- Before a pay control can be tapped, show what is bought, the price in the local format, who is paid, the renewal and the trial end, with an action label.
- Consent boxes start unticked, and refusing an optional one never blocks the flow (GDPR Article 7).

Sources:
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/ratings-and-reviews.json
- https://developer.apple.com/app-store/review/guidelines/
- https://support.google.com/googleplay/android-developer/answer/9900533
- https://gdpr-info.eu/art-7-gdpr/

## 14. Never a reason

These claims are never a justification. Justify a change with this target's evidence and a mechanism instead. Reason: effects from other products are priors, not predictions for this one.
- "Too many choices kill conversion": a meta-analysis found a mean effect of about zero. Use "fewer choices" only when users must compare many similar options.
- "Change the button colour": contrast and clarity are the mechanism, not the hue.
- "5 reviews give +270%": e-commerce data on real reviews against none. Never fake reviews.
- "Hard paywalls convert 5x": medians across different apps. Refunds are the guardrail; do not make churn claims.
- Pattern-library wins: GoodUI lists 169 winning, 286 insignificant positive, 152 insignificant negative and 43 losing tests. They are priors, not proof.
- Industry benchmarks used as this product's baseline.

Sources:
- https://econpapers.repec.org/RePEc:oup:jconrs:v:37:y:2010:i:3:p:409-425
- https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales
- https://www.revenuecat.com/state-of-subscription-apps-2025
- https://goodui.org/patterns/
