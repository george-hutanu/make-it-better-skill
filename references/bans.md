# Bans

One shared list of what a change may never contain: manipulation, AI-made looks and words, and claims that do not transfer. Check it on every card in step 3 and on the after in step 5.

Contents:
1. How to use this list
2. The refuse list, R1 to R18
3. Timing rules
4. Minors
5. Growth add-ons
6. Visual tells, every surface
7. Native app tells
8. Expert tool tells
9. Motion tells
10. Copy tells, English and Romanian
11. Text targets
12. Prompt and skill tells
13. Folklore: claims never to cite

## 1. How to use this list

- Check every card twice: on the idea before it is rendered, and on the finished after. Reason: a clean idea can still be built with a banned detail.
- One hit drops the card. Take the next one. Never soften a hit into a weaker version of itself. Reason: a softened trick is still a trick, and it costs a round to find out.
- Precedence. An item that the project's design system or the platform guidelines prescribe is skipped, and the skip is noted in PROOF.md. A generic taste list never overrides an approved token or design-system rule. For example, a list that bans "system fonts" or "warm off-white grounds" does not apply where the platform font and an approved paper colour are the project's rule.
- Tells in the after. List the tells in the before, then in the after. The change adds 0 new tells. An after with 3 or more tells in total, old ones included, fails and is reported. Old tells are fixed only when they are the chosen lever. Reason: one tell alone can be a deliberate choice; several together read as machine-made.
- Use the craft skill's list too. When `~/.claude/skills/craft/references/anti-patterns.md` exists, scan against it as well as this file. When it does not, use section 6 here alone. Never edit craft's file from this skill.
- A ban stops only what it names. When you or a judge notice a new default you keep reaching for, add it to this run's bans list in LOG.md and to every later ideator, scorer and judge prompt of the run. Reason: dropping one cliche makes the model reach for the next default.
- The law is the floor, not the bar. The refuse list applies to every audience, business users included, and in every country.
- If a lever works only through an item on this list, pick another lever.

Sources: https://claude.com/blog/improving-frontend-design-through-skills ; https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-5 (name specific patterns rather than "avoid an AI look") ; https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md

## 2. The refuse list, R1 to R18

One yes drops the card.

- R1. Urgency or scarcity that is not literally true: countdowns not tied to a real deadline, "only N left" unless read live from real data, "offer ends" (UCPD Annex I point 7).
- R2. Social proof that is not real and current: invented or filtered reviews, ratings, user counts, logos, awards, testimonials, "X booked today" (UCPD Annex I points 23b and 23c; the FTC final rule of 14 Aug 2024 bans fake and AI-generated reviews). Real numbers only, from a named source, with the date.
- R3. Confirmshaming or guilt on the decline option.
- R4. Preselected consent, marketing, paid add-ons, higher plans or data sharing (CJEU C-673/17 Planet49; GDPR Art 7 and Recital 32).
- R5. Uneven choice: the business's option bigger or first, "no" as a grey or tiny link, hidden, or more taps away. Accept and decline use the same control type and height. Decline text has contrast of at least 4.5:1, and both choices meet the target-size floor. Never below the fold, never timed.
- R6. Nagging: asking again after a "no" in the same session; a custom rating prompt instead of the system one (App Review 5.6.1); asking for a rating more than 3 times in 365 days, or less than a week or two apart (HIG Ratings and reviews).
- R7. A hard exit: cancel, unsubscribe, delete account, withdraw consent or sign out is harder or more hidden than joining (GDPR Art 7(3); Play subscriptions policy).
- R8. Hidden or late costs; a price or term shown only after commitment; a trial without its length and the price after it (App Review 3.1.2(c) and the subscriptions page; Play subscriptions policy).
- R9. A fake discount: a "was" price that is not the lowest of the prior 30 days (Price Indication Directive Art 6a, added by Directive 2019/2161; UNVERIFIED, not opened).
- R10. Trick wording. A pay or consent button labelled "OK" or "Continue". A pay control that does not say what is bought, the amount, who is paid and whether it repeats.
- R11. Disguised ads or paid ranking shown as neutral; an upsell styled as an OS alert or permission dialog.
- R12. Forced action: a feature gated on a rating (App Review 3.2.2(x)), on turning on notifications, location or tracking (5.1.2(i)), on sharing or inviting, or on data the task does not need (GDPR Art 7(4)).
- R13. Sneaking items, plans, consents or price changes into a flow (App Review 5.6).
- R14. False claims about the product, its features, price or results; a promise of a feature or trial that does not exist today (App Review 2.3, 2.3.1(a)). Every claim on a public page traces to a built feature and a decided question.
- R15. New tracking to measure the change: an analytics SDK, identifier, cookie, new event name, log line or stored field, unless the project's privacy rules already allow exactly that. Propose it to the owner as separate work.
- R16. Compulsion loops: loss-of-streak threats, ranked named leaderboards, variable rewards, autoplay, re-engagement or win-back pushes, confetti or badges added only to raise engagement numbers.
- R17. A time limit the user cannot turn off, change or extend (WCAG 2.2.1). A call to action, offer or undo that lives only in a toast that disappears.
- R18. Marketing push without its own explicit in-app opt-in and an in-app off switch, or marketing sent as Time Sensitive (App Review 4.5.4; HIG Managing notifications). Classify every notification change as transactional or marketing.

Why the list is needed: these tricks are common. One crawl found 1,818 dark-pattern instances on 1,254 of about 11,000 shopping sites. The EU's 2022 sweep found 148 of 399 shops with at least one checked pattern. Several are illegal in the EU, and several break App Store and Play rules.

Legal scope, stated honestly: DSA Art 25 binds only online platforms that are not micro or small enterprises, and its 25(3) items are topics for Commission guidelines, not separate bans, so it is not cited above. The skill applies the whole list as its own rule regardless of the law that binds the project.

Sources: https://www.legislation.gov.uk/eudr/2005/29/annex/I/adopted ; https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02005L0029-20220528 ; https://www.legislation.gov.uk/eudr/2019/2161/article/3/data.htm ; https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials ; https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers ; https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125en.pdf ; https://gdpr-info.eu/art-7-gdpr/ ; https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32022R2065 ; https://developer.apple.com/app-store/review/guidelines/ ; https://developer.apple.com/app-store/subscriptions/ ; https://support.google.com/googleplay/android-developer/answer/9900533 ; https://developer.apple.com/tutorials/data/design/human-interface-guidelines/ratings-and-reviews.json ; https://developer.apple.com/design/human-interface-guidelines/managing-notifications ; https://www.deceptive.design/types ; https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-032022-deceptive-design-patterns-social-media_en ; https://www.w3.org/TR/WCAG22/ ; https://arxiv.org/abs/1907.07032v2 ; https://webtransparency.cs.princeton.edu/dark-patterns ; https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_23_418/IP_23_418_EN.pdf

## 3. Timing rules

- No new purchase, rating, sharing or notification ask before the user's first moment of value. An account step the spec already requires stays.
- A system permission is asked at first use of the feature, with a one-line reason. The HIG allows asking during onboarding only when the app cannot work without it. The project file may be stricter.
- A rating ask comes only after a clear success. Never at first launch, never in the middle of a task.
- Never call the review API from a button: Apple and Play both say it may show nothing. A lasting "rate the app" link opens the store page instead.

Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/onboarding.json ; https://developer.apple.com/design/human-interface-guidelines/privacy ; https://developer.apple.com/documentation/storekit/requestreviewaction ; https://developer.android.com/guide/playcore/in-app-review

## 4. Minors

If people under 18 may use the target:
- R16 is absolute: no streaks, leaderboards, variable rewards or engagement pushes.
- Add no new ask for money or personal data aimed at them. Asks the spec already requires stay.
- Any gamification has an off switch.
- Failure is framed as mastery, not loss.
Treat a screen as possibly used by minors until the project answers otherwise. The project file names the screens and the open question that decides it.

The Commission's 2025 guidelines on protecting minors are voluntary and exclude micro and small enterprises. The skill applies these rules anyway.

Sources: https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors ; https://commission.europa.eu/law/law-topic/consumer-protection-law/review-eu-consumer-law_en

## 5. Growth add-ons

Banned as "the bold move" by default: a launch modal or a carousel of feature cards; exit-intent popups; stacked banners; fake badges or red dots; flame or emoji streaks; pulsing, glowing or shaking calls to action; auto-advancing carousels; "Only X left" or "Popular!" tags; fake chat bubbles; confetti on ordinary actions; a second competing primary call to action.

An added element removes one of the same weight, or you show that the reading load does not rise. Reason: each add-on looks like a win alone, and together they bury the main action.

This list is this skill's own, not the craft skill's.

Sources: https://www.nngroup.com/articles/mobile-app-onboarding/ ; https://www.nngroup.com/articles/ten-usability-heuristics/ (heuristic 8)

## 6. Visual tells, every surface

- an icon in a coloured rounded square on every row;
- a card with a shadow around every group;
- more than one accent colour on a screen;
- gradient or glass fills on controls without a reason;
- emoji in copy or as icons;
- a sparkle icon for anything "smart";
- "Welcome back, <name>!" greeting headers;
- grey-on-grey text (#999 on white is about 2.85:1, under the 4.5:1 floor);
- the same 16 to 24 px radius on everything;
- two icon sets mixed;
- centred body text and centred lists;
- invented numbers, ratings or testimonials;
- fake UI built from grey rectangles instead of the real product;
- a single accented word in a headline;
- identical feature cards in a row;
- all-capitals eyebrow labels above headings.

Web and landing pages, used when the craft list is missing: a centred hero with headline, subline and two buttons over a screenshot in a browser frame; purple-to-blue or pink-to-orange gradients; gradient text; a "Trusted by" logo strip or a stats band with invented figures; floating blurred colour blobs; every section on a different tinted background; pill badges above the heading.

Sources: https://claude.com/blog/improving-frontend-design-through-skills ; https://www.w3.org/TR/WCAG22/ (contrast ratio formula)

## 7. Native app tells

For Apple-style surfaces. Each fails unless the approved design system says otherwise.
- a logo where it is not needed for context, for example in a navigation bar;
- branding on the launch screen;
- a hidden tab bar on a top-level screen, a disabled tab, a "More" tab, actions in the tab bar;
- a custom back control that drops the system back gesture;
- two choices drawn at different sizes (use style, not size);
- brand colour on every control;
- link colour on text that cannot be tapped;
- a custom body font, or more typefaces than the design system uses; Ultralight, Thin or Light weights for UI text;
- a forced tutorial, or one shown again after a skip;
- a permission request at launch when the feature does not need it yet;
- a badge for anything non-critical;
- Liquid Glass on content;
- red or destructive styling used as decoration;
- on an Android app that must look like its iOS twin, Material-only idioms: a floating action button, dynamic colour, filled tonal buttons, Material bottom sheets, ripple-heavy cards.

The HIG calls a custom body font "not recommended", not banned, so a design system may set one. The rule about white-filled buttons with black labels is visionOS only; do not apply it elsewhere.

Sources: https://developer.apple.com/design/human-interface-guidelines/branding ; https://developer.apple.com/design/human-interface-guidelines/tab-bars ; https://developer.apple.com/design/human-interface-guidelines/buttons ; https://developer.apple.com/design/human-interface-guidelines/typography ; https://developer.apple.com/design/human-interface-guidelines/onboarding ; https://developer.apple.com/design/human-interface-guidelines/color ; https://developer.apple.com/design/human-interface-guidelines/materials

## 8. Expert tool tells

For admin panels and other tools people use for work:
- vanity KPI tiles;
- charts nobody asked for, especially pie, gauge and 3D charts;
- gradient headers;
- a command palette for a short menu (under about 15 items, house rule);
- a first-run tour;
- a density toggle offered as the bold idea;
- customisation offered as the fix (most users do not customise).

Sources: https://www.nngroup.com/articles/dashboards-preattentive/ ; https://www.nngroup.com/articles/flexibility-efficiency-heuristic/

## 9. Motion tells

Each fails unless the project's spec sets it. These extend the craft list's Motion section, which already bans fade-up on scroll, uniform easing, bouncing in, letter-by-letter fades and parallax everywhere.
- staggered entrances on every list or screen;
- springs bouncier than about 0.4 on UI (house rule, from Apple's advice to be cautious with bounce);
- anything scaling from 0;
- infinite pulsing or glowing calls to action;
- flashing countdowns, or motion used for urgency;
- animated gradient or blob backgrounds;
- typewriter text;
- confetti or celebration on routine success;
- ease-in on entrances;
- a new custom page transition replacing the platform's own;
- a haptic on every tap;
- sounds with no matching visual.

Sources: https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md ; https://developer.apple.com/videos/play/wwdc2023/10158/ ; https://developer.apple.com/design/human-interface-guidelines/motion

## 10. Copy tells, English and Romanian

Banned in new text unless the spec already has it.

Words, English: unlock, elevate, seamless, effortless, supercharge, revolutionize, game-changer, journey, empower.

Words, Romanian (proposed list; the owner may edit it): Descoperă, Deblochează, Transformă, Experiența ta, Călătoria ta, fără efort, fără bătăi de cap, la un click distanță, totul într-un singur loc, simplu și rapid, Hai să…, Ești gata să…?, revoluționar, perfect; calques such as "face sens".

Shapes:
- three items where two or four are true;
- a headline and subline that say the same thing;
- "not only X but also Y" ("nu doar X, ci și Y");
- em dashes in UI text;
- exclamation marks;
- emoji;
- "Oops" or "Ups", and other cute errors;
- fragments. Like. This.

Headline swap test: put a competitor's name in the line. If it is still true, rewrite it.

Claims: any number, testimonial, award, superlative ("cel mai", "the best") or speed claim that code or real data cannot back.

Pressure: confirmshaming on the decline option, fake urgency, a hidden way out.

Length: not longer than the old text unless that is the point. Short sentences and plain words. GOV.UK advises splitting sentences over 25 words.

Voice is fixed input, never the bold change. Use the project's form of address and its glossary terms (the project file). Draft in the UI language; never translate from English. On money, errors, consent, minors, deletion and exams, the tone is serious, respectful and matter-of-fact.

Check only added lines, and count English words, "!" and emoji yourself:
```
git diff -U0 -- <strings file> | rg '^\+' | rg -i '<ban list as a regex>'
```
A hit fails the change. An existing hit is not yours to fix unless it is the chosen lever and no approved spec quotes it.

"Journey", "empower" and the Romanian list are this skill's own additions, not from the Wikipedia list.

Sources: https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing ; https://www.nngroup.com/articles/tone-of-voice-dimensions/ ; https://www.deceptive.design/types/confirmshaming ; https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/

## 11. Text targets

For messages, emails, store text, docs and other text:
- Bold means new structure or new useful information. Never louder words, never more messages.
- No new message type, channel or marketing sequence as the change. That is a proposal.
- The copy tells in section 10 apply to every added line.

## 12. Prompt and skill tells

A "better" prompt is often worse. A prompt or skill change fails if it adds any of these:
- new capitals, `CRITICAL` or `MUST` for emphasis. Reason: recent models overreact to them; a rule with zero exceptions belongs in a hook, a deny rule or a validator.
- two instructions that conflict. Read the new version top to bottom once for this alone.
- "double-check" or "re-verify" lines. Reason: they add cost without gain; ask for a concrete check instead.
- a request to write out reasoning in the reply. Ask for a short explanation instead.
- "only report high-severity" filters on review prompts. Reason: they are followed literally; report everything and filter in a separate pass.
- a rule that lost its reason, or a removed rule whose reason still holds.
- more than 5 examples, examples that all look alike, or examples not marked as examples. Use 3 to 5 diverse ones in `<example>` tags.
- extra length without a written reason.
- time-sensitive text, or two terms for one concept.

Sources: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5 ; https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices ; https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices ; https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide ; https://code.claude.com/docs/en/best-practices

## 13. Folklore: claims never to cite

Never justify a problem or a change with a statistic from another product. Justify it with this target's evidence and a mechanism. Reason: these numbers come from other products, other audiences or no experiment at all, and a growth lead would reject each one.

- "Too many choices kill conversion" (the jam study). A meta-analysis of 63 conditions in 50 experiments (N = 5,036) found a mean effect of about zero. Use choice reduction only when you can show the user must compare many similar options.
- "Change the button colour." Colour alone is not a mechanism. Contrast and the clarity of the primary action are.
- "5 reviews = +270%." That compared e-commerce products with real reviews against products with none. A new product has none, and reviews are never faked (R2).
- "Hard paywalls convert 5x" (RevenueCat medians, 12.1% against 2.2% in 2025). These compare different apps, so they show correlation, not the effect of one app switching. Refunds are higher (5.8% against 3.4%), and one-year retention ends up about the same (2026 report). Never a reason to change a business model, and never phrase it as a churn claim.
- Pattern libraries (GoodUI and similar) are priors for which idea to try, not proof. Of GoodUI's tests, 169 won, 286 were positive but not significant, 152 were negative but not significant, and 43 lost.
- Industry benchmarks ("average conversion is 2%") are never a baseline for this target.
- "53% of mobile visits leave after 3 s": a Google Analytics benchmark from about 3,700 opted-in sites, March 2016. A direction only.
- "0.1 s faster = +8.4% retail conversion" (Deloitte and 55 for Google, 2019): observational, with no A/B test. Vodafone ran a real A/B test (31% better LCP, 8% more sales), but it is one company.

Effect sizes from other products may be quoted as priors in a card's "why", never as a prediction for this target.

Sources: https://econpapers.repec.org/RePEc:oup:jconrs:v:37:y:2010:i:3:p:409-425 ; https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales ; https://goodui.org/patterns/ ; https://www.revenuecat.com/state-of-subscription-apps-2025 ; https://www.revenuecat.com/state-of-subscription-apps-2026/ ; https://blog.google/products/admanager/the-need-for-mobile-speed/ ; https://web.dev/case-studies/milliseconds-make-millions ; https://web.dev/case-studies/vodafone
