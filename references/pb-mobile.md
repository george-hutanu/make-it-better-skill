# Playbook: app screens and flows

Read this for type `app`: a native iOS or Android screen, a flow of screens, a system prompt, a store page, a paywall or a pricing screen.

Contents:
1. When this applies
2. Look: surface and metric, inventory, capture matrix, first-run protocol, walk, twins, platform checks, HIG check
3. Moves
4. Limits: native first, system prompts and ONE-SHOT, notifications, minors, gestures and glass, store and money surfaces, copy you never rewrite
5. Proof
6. Sources

## 1. When this applies

- The target runs inside an iOS or Android app, or it is the app's store page, paywall or a system prompt the app triggers.
- You see it by running it on your own simulator or emulator. Reason: reading code is never looking, and a warm developer device hides the real first run.
- The goal is the one action the screen exists for, or task success in taps, typed characters, seconds and errors.
- If the target is not a growth surface (a settings screen, for example), say so and use task success or look as the goal. Never invent a conversion metric for it.
- A change that also moves copy, motion or speed keeps this playbook and adds the checks of those types.

## 2. Look

### 2.1 Pick the surface and the metric

Name the one surface and the one number it should move. Say where the number comes from, or say it cannot be measured here and use a measured proxy.

| Surface | Metric | Source |
|---|---|---|
| Store page | impressions to downloads | App Store Connect Analytics, Play Console |
| Sign-up or login | taps, typed characters and seconds to home | measured on simulator or emulator |
| Activation | taps, screens and seconds from first open to the first value moment, per role | measured |
| Permission | opt-in rate if counted; otherwise when and where the prompt appears | aggregate counts, or measured |
| Paywall | purchases or trial starts per paywall view | store reports |
| Empty state | steps to the primary action | measured proxy |
| Retention, notifications | D1 and D7 returns, push open rate | only if the product keeps per-user data |
| Ratings | average and count | store |

- Read the project file for what the product can measure. Many products keep only aggregate counts, so funnels and D1 or D7 are not measurable; use proxies and say so.
- Do not paste opt-in benchmark numbers into the audit. Reason: the widely quoted figures could not be verified; only "iOS and Android opt-in rates are near parity" (Airship) may be cited.

### 2.2 Inventory before ideas

List what each mechanism does today, so you never propose one that already exists. Search the code and docs:

```
rg -n "requestAuthorization|provisional|POST_NOTIFICATIONS|shouldShowRequestPermissionRationale|requestReview|ReviewManager|oneTimeCode|SmsRetriever|SmsCodeConsent|StoreKit|BillingClient|Product.products|registerForRemoteNotifications"
```

- Also read the screen inventory for empty, first-run and permission states.
- For each hit, write one line: where it asks, when, on which platform, and once or every time.
- If the mechanism exists, improve it or pick another idea. Reason: past runs proposed features the app already had (one-time-code autofill) and missed the real weak spot (a cold permission ask on the first home screen).

### 2.3 Capture matrix

The shared capture rules apply: pinned data and clock, two captures and the stillness check, and file names `<screen-id>-<state>-<theme>-<size>.png` in `before/`. Record the conditions with the captures: device name and UDID, OS, appearance, text size, locale, test account, data fixture, route, scroll offset and commit SHA. If the base is already edited, capture the before from a clean worktree at the base commit, never from a mock.

| Axis | Capture |
|---|---|
| iOS sizes | The project's primary iPhone at its native size (the project file names it), plus the smallest supported phone (iPhone SE 3rd generation, 375x667 pt, HIG Layout; also the fold check). |
| Android sizes | Your own emulator of the project's reference phone (Pixel 7, 1080x2400 px, when the project names none; house rule). |
| Themes | Light and dark. |
| Text size | Default, plus the largest accessibility size on the main state: AX5 on iOS, font scale 2.0 on Android (Android 14 features). |
| States | Every state the change touches, from: ideal, empty (first use), partial (1 or 2 items), loading, error, offline, plus the project's own states. Add the worst moment of the flow (an error, a long wait, a failed result) and its last screen. |
| Extended (layout changes) | iPhone Duo closed, half open at 130 degrees (house rule) and open (`set_posture`), only when a simulator for it is installed; an Android window of smallest width 600 dp or more (Android 16 behaviour changes); landscape only if the app supports it. |
| Stress (main state) | Real strings from the string file (never lorem ipsum, English placeholders or invented figures); the longest real name and title; a capital with diacritics at the top of a title or label; a 3-digit number where a number shows (house rule); every slot at its longest realistic value; the largest text in dark mode. |
| Motion and flows | H.264 video of the same action, plus a 2 fps contact sheet for judges and a Reduce Motion recording. |

Minimum by size:
- Small: the touched state in both themes at the primary size, plus the largest text.
- Medium and Large: all 6 core states in both themes at the primary size, plus the main state at the other sizes and at the largest text.
- Write each state you cannot reach, with the reason.

Commands (always your own device by UDID, never `booted`, never an emulator another session holds):

```
xcrun simctl status_bar <udid> override --time 9:41 --batteryState charged --batteryLevel 100 --wifiBars 3 --cellularBars 4
xcrun simctl ui <udid> appearance dark
xcrun simctl ui <udid> content_size accessibility-extra-extra-extra-large   # read it back; restore `large` after
xcrun simctl io <udid> recordVideo --codec=h264 before.mp4                 # the default codec is HEVC
adb -s <serial> shell settings put global sysui_demo_allowed 1
adb -s <serial> shell am broadcast -a com.android.systemui.demo -e command enter
adb -s <serial> shell am broadcast -a com.android.systemui.demo -e command clock -e hhmm 0941
adb -s <serial> shell cmd uimode night yes
adb -s <serial> shell settings put system font_scale 2.0                   # restore 1.0 after
adb -s <serial> shell screenrecord /sdcard/before.mp4
ffmpeg -y -i in.mp4 -t 8 -vf "scale=780:-2,fps=30" -c:v libx264 -pix_fmt yuv420p -crf 26 -movflags +faststart -an out.mp4
```

- The ffmpeg line keeps a clip at 8 s and 3 MB at most (house rule). Reason: HEVC does not autoplay on an iPhone page; H.264 with `muted autoplay loop playsinline` does.
- Reach states with existing fixtures, stand-in APIs or the UI tests that already drive a state. Never write new data on shared staging to reach a state. Make offline with the project's fault proxy or the simulator's own setting, never the Mac's network. Do not write new tests just to look.
- Never pixel-diff a mockup render (390x844 at scale 3, house rule) against a device shot. Reason: the sizes differ, so every diff is noise.

### 2.4 First-run protocol

Growth flows depend on install state: permission asked or denied, session, empty data. Start each first-time run from a true first-run state, on the same device, OS, themes and text sizes before and after.

- iOS simulator: `xcrun simctl uninstall <udid> <bundle>`, then reinstall. `simctl privacy reset` has no notifications service, so it does not reset the notification alert.
- Android: `adb -s <serial> shell pm clear <pkg>` or reinstall. For the permission alone:

```
adb -s <serial> shell pm revoke <pkg> android.permission.POST_NOTIFICATIONS
adb -s <serial> shell pm clear-permission-flags <pkg> android.permission.POST_NOTIFICATIONS user-set user-fixed
```

- Revoking may not be enough: an app can record in its own storage that it already asked. Check the inventory and clear app data when it does.
- Use a build in which the app really asks, and the build type the project allows on simulators (the project file names it). Heavy builds go under the project's build lock.
- Record the whole flow as video from app open to the value moment, on both platforms.

### 2.5 Walk the main task twice

Walk it on video twice: first time (fresh install, new test account, no data) and returning (data present, app killed and reopened).

- For each step record: screen, taps, typed characters, seconds.
- At each step answer the 4 cognitive-walkthrough questions: will the user try to achieve the right result; will they notice the correct action; will they link it to their goal; will they see progress after acting. Any "no" is a problem candidate.
- Record time to first value and the number of prompts, tips or permission requests before it. Target: 0 (house rule).
- Use only test accounts and test numbers from the project's allowed range. Record each one you create, and delete the account after.

### 2.6 Twins

When the product has twin surfaces (an iOS app and an Android app, often a web panel that follows them), a change to one is a change to both, in the same run.

- The mock before go shows every twin. A shipped change builds every twin in the same run; each platform may land in its own PR if that is the project's practice.
- If both cannot be built and rendered, deliver a mock for both, not code on one. Reason: an iOS-only edit makes the Android twin drift.
- Add `after/parity-<state>.png` with the platforms side by side for every state.
- Styling changes go into the shared layer or tokens (the project file names them), never into one screen. Screen content changes (copy, order, what leads) are made on that screen on every surface.

### 2.7 Platform checks while looking

- Prove on Android first when Android has the larger share of the product's market. Name the share source and month (StatCounter by country).
- Android: the system prompt appears where the design expects it; content clears the status bar, the gesture bar and 3-button navigation (edge-to-edge is enforced at targetSdk 35 or later, and onboarding and sign-in are named as easy to miss); back and predictive back work (at targetSdk 36 `onBackPressed` is not called, so use OnBackPressedDispatcher, BackHandler or PredictiveBackHandler); text fits at font scale 2.0.
- iOS: Dynamic Type to AX5; targets at least 44x44 pt (HIG Accessibility).
- Every size: express widths as a share of the container or as token margins, never fixed points. Check the smallest supported phone, a standard phone, iPhone Duo poses when a simulator exists, and an Android window of smallest width 600 dp or more (Android 16 at targetSdk 36 ignores orientation locks there).
- Custom bars (a custom tab dock, for example) do not get the system side placement on iPhone Duo. Report what happens.
- If the app locks orientation, say so and do not change it without the owner.

### 2.8 HIG check before ideas

The HIG changes often, so rules from memory go stale.

- Read https://developer.apple.com/design/whats-new/ and note every guidance page changed in the last 12 months (house rule) that touches the target.
- Always read design-principles, branding and accessibility as JSON, plus the page for each component you change:

```
curl -s https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<slug>.json
```

- The text is in `primaryContentSections`. If the JSON returns no text, do not cite the HIG for that point. Slugs to know: `apple-in-app-purchase` (not `in-app-purchase`), `materials` for Liquid Glass (`liquid-glass` returns 404).
- Write a "HIG checked" table for the proof: page | URL | change-log date | rule quoted (15 words at most, house rule) | before pass or fail | after pass or fail. Choose no idea before this table exists.
- When the project's approved design system and the HIG disagree, the project design system wins by default (proposed); note the conflict on the proof page.

## 3. Moves

Use one of these moves, or say in one line why your idea beats all of them for this surface. Check each against the inventory first. Effect sizes are priors from other products, never predictions for this one.

- Value before account. Let people try the core thing before sign-up. Duolingo moved sign-up later and reported about +20% DAU, and soft walls +8.2% (First Round Review). Fits only when the content needs no account (App Review 5.1.1(v)). Not where the spec puts sign-in first.
- Ask at the value moment. Request notifications in context, after the first task that needs them (Apple's example: after the person schedules a first task), or use iOS provisional authorization. Not as a modal soft-ask (section 4.2).
- Empty state as activation. Show the status, what this is and how to fill it, and one direct pathway (NN/g's 3 guidelines). Not a forced tutorial.
- Rating at the success moment. Ask after a completed task, never at first launch, in onboarding or mid-task, and leave at least a week or two between requests (HIG Ratings and reviews).
- Honest trial. A timeline that shows the day the charge comes, with a reminder before it. Blinkist reported +23% trial sign-ups; Slopes saw +4% trial starts but 7.8% lower trial-to-paid among reminder users (Slopes Diaries 39). Treat it as a test, not a sure win.
- System surfaces. A widget; a Live Activity for an event with a clear start and end (up to about 8 hours, never ads; HIG Live Activities); "Add to calendar" with EventKitUI, which needs no calendar permission on iOS 17 or later.
- Remove a step. One-time-code autofill (`oneTimeCode` on iOS, SMS User Consent or SMS Retriever on Android), sensible defaults, postponed setup (HIG Onboarding).
- Remove before you add. An added element removes one of the same weight, or you show the reading load does not rise.

## 4. Limits

### 4.1 Native first

- For transitions, sheets, navigation, buttons, haptics and celebration moments, start from the platform's system component and motion. Use a custom effect only with a one-line reason naming what the system one cannot do. Reason: a past custom transition was replaced after the owner asked for native behaviour.
- Enlarge only vector content; never scale up raster or canvas pixels. Reason: a past 1.9x raster lens turned blurry.
- An Android app that mirrors iOS fails on Material-only idioms even if they score well: FAB, dynamic colour, filled tonal buttons, Material bottom sheets, ripple-heavy cards.

### 4.2 System prompts and the ONE-SHOT rule

Permission priming is the most common bold growth move, and the default version (a modal with "Allow" and "Not now") breaks the HIG. Apple and Google also disagree, so copying one platform's dialog to the other breaks a rule.

iOS (HIG Privacy):
- Ask when the feature is used. Avoid asking at launch unless the app cannot work without it.
- A custom screen before the alert (camera, microphone, location, contacts, calendar, tracking) has one button titled like "Continue" or "Next", in the UI language. No close or cancel, never "Allow".
- HIG lists designs that get rejected (in its tracking section): offering incentives, a screen that looks like a request, an image of the alert, marking the screen behind the alert.
- For notifications, consider provisional authorization (`.provisional`): no prompt, quiet delivery, Keep or Turn off buttons on the notification.

Android:
- Ask in context, from a user action.
- Show an educational UI only when `shouldShowRequestPermissionRationale()` returns true, and give it a cancel.
- After a denial, degrade gracefully. Never nag, and never link to Settings to make the user change their mind.

A pattern that fits both:
- No modal soft-ask. Put a control inside the feature (for example a row "Notify me when a lesson moves", in the UI language) whose tap opens the system prompt.
- Check the permission status first. If the user already answered, show the current state instead of a button that does nothing.
- A permission request from a button is allowed. A review prompt from a button is not, because the review API may show nothing.
- Never make a feature or reward depend on granting access (App Review 5.1.1(iv), 5.1.2(i)).

ONE-SHOT. These prompts can be spent only once: iOS shows the notification alert once, Android treats a second denial as permanent, the iOS review prompt shows at most 3 times in 365 days (StoreKit docs), and Play's review quota is undisclosed. A change that moves, adds or rewords a system permission prompt, a review prompt or an ATT prompt is ONE-SHOT. A ONE-SHOT change:
1. is marked ONE-SHOT in CHANGE.md, PROOF.md and the final message;
2. always stops for the owner's go on the mock before code, even if the argument said go;
3. ships with an App Store phased release (App Store Connect help: 1, 2, 5, 10, 20, 50 and 100% over 7 days, pausable for up to 30 days in total, reaching only users with automatic updates) or a Play staged rollout;
4. never calls the review API from a button. A persistent "Rate the app" link (in the UI language) opens the store page instead: on the App Store with `?action=write-review`, on Play the listing.

Timing:
- Never add a purchase, rating, sharing or notification ask before the first moment of value.
- Add no new account or sign-in ask, but leave an account step the spec already requires.
- A rating ask comes only after a clear success or at a natural break, never during a task or on first launch.
- No tutorial or tip blocks the first task. An existing tutorial stays optional and is not shown again after a skip.
- The project's own rule wins when it is stricter (for example "permission prompts only at first use"); the project file names it.

### 4.3 Notifications

- Label every added or edited notification transactional (about something the user booked or did) or marketing (meant to bring the user back or to sell).
- Marketing needs: its own opt-in screen in the app that says what will be sent, an in-app setting to turn it off, the normal interruption level, and the owner's approval. Time Sensitive is only for events happening now or within an hour (HIG Managing notifications).
- Prefer making transactional notifications more useful (an action button, a deep link to the exact screen) over sending more. Reason: users see how many notifications an app sends per day and can revoke the permission.
- On Android, use one channel per kind. A new push type, channel or marketing sequence is always a proposal.

### 4.4 Minors and anxious users

If people under 18 (house rule; the project's legal age may differ) may use the target, add none of these unless the owner approves after reading the project's open legal questions: streaks, loss threats, countdowns, re-engagement or win-back push, variable rewards, artificial urgency, ranked named leaderboards, autoplay. The default is no (proposed).

- Celebrations stay short, respect Reduce Motion and never lead into an ask. Failed results use mastery framing ("what to practise next"), not loss. Any gamification has an off switch.
- Add no new ask for money or personal data aimed at a minor. Existing asks the spec requires stay.
- Treat every learner-facing screen as possibly used by a minor until the owner says otherwise, and say in PROOF.md that you checked this.
- The European Commission's Art. 28 DSA guidelines on minors (14 July 2025) are a reference only: they are voluntary and bind online platforms that are not micro or small enterprises. The Digital Fairness Act is a proposal, not law.

### 4.5 Gestures, glass and materials

Gestures:
- A new gesture is a shortcut. The same action also has a visible single-tap control and a named accessibility action (WCAG 2.5.1, 2.5.7). The tap control fires on release or can be undone (WCAG 2.5.2).
- A gesture starts clear of every screen edge by the project's edge zone (24 pt or 24 dp unless the project file says otherwise; proposed, house rule) and never replaces the system back swipe.
- On Android, back goes through OnBackPressedDispatcher, BackHandler or PredictiveBackHandler; target SDK 36 has predictive back on by default.
- Add the row to the project's gesture list in the same change. Discovery uses the app's existing hint pattern, not a tutorial.
- A slide or hold control with no tap path may fail WCAG 2.5.7. Never copy one to a new place.

Glass and materials (HIG Materials): no Liquid Glass in the content layer (sliders and toggles while in use are the exception); at most 1 tinted glass control per view; no new background, border or shadow on bars; inner radius equals outer radius minus padding.

### 4.6 Store and money surfaces

Growth changes are where apps get rejected. Never change a price, a trial length, a plan limit, a discount or what a plan includes. Those are business decisions: check the project's open questions and propose them with evidence. You may redesign how the existing offer is presented.

Store review gate. Fill one line in PROOF.md: "Store review risk: low / medium / high", with the guideline IDs for each area you touched.
- Paywall or purchase (Apple 3.1.2(c) and the subscriptions page): name, duration and what is included in concrete terms; the full renewal price shown clearly; restore purchases (3.1.1); terms and privacy links; the billed amount is the most prominent price, with any breakdown smaller and below it; a trial states its length and the price after it (auto-renewable trials follow 3.1.2(a) and the offer details in App Store Connect). Always a visible close (house rule).
- Paywall on Play: offer terms clear, dismiss clearly visible, no monthly breakdown as the main price of an annual plan, no one-time benefit disguised as a subscription.
- Login or account: 5.1.1(v) (no login without significant account-based features; account deletion in the app); 4.8 only if a third-party or social login is the primary login.
- Permissions and data: 5.1.1(ii), 5.1.1(iv), 5.1.2(i). Push: 4.5.4.
- Reviews: 5.6.1, 3.2.2(x). Play: no question before or during the review card, the card not altered, no overlay.
- Store page: 2.3; 2.3.3 (screenshots show the app in use); 2.3.7 (no prices, terms, other apps' names or unverifiable claims in metadata).
- Any change: 5.6.

Paywall guardrails: refunds, cancellations in the first period, support messages. Show the before and after of the purchase screen on each platform that has a purchase flow. Never cite "hard paywalls convert 5x" or a churn claim as a reason. Reason: those medians compare different apps, and one-year retention for hard and soft paywalls is nearly the same, while refunds run higher (RevenueCat).

Store page as target. Change one thing: the first 1 to 3 screenshots (they show in search results when there is no app preview), the icon, or the first sentence of the description (what users read without tapping "more").

Count every text field with Python `len()` and write "n / limit". Limits (App Store Connect platform version information; Play help 9898842): App Store name 30, subtitle 30, promotional text 170 (changeable without a new version), keywords 100; Play title 30, short description 80, full description 4,000 characters.
- Play bans emoji in the title, "#1", prices and promotions, text in all capitals and unattributed testimonials.
- Deliver the new assets and text as files in the work folder, plus a test plan. Never upload, paste or start a test yourself; the owner pastes the text and starts any experiment.
- Test plan options: Apple product page optimization (Apple product page optimization page: up to 3 treatments of icon, screenshots and previews only, up to 90 days, wait for 90% confidence; text is not tested there), or a Play store listing experiment (Play help 6227309: up to 2 variants, one asset type at a time; testing text there is UNVERIFIED).
- Fix the sample size in advance: n per arm = 16 x p(1 - p) / d^2 (Evan Miller). If n needs more than 4 weeks of current traffic (house rule), the test is not possible; say so.
- Note any screen change that makes the store screenshots stale ("retake needed").

Install path from the web:
- When the app is live in the stores, prefer the browser's own prompt: the iOS Smart App Banner, `<meta name="apple-itunes-app" content="app-id=<App Store ID>">`. It does not show where the app is unavailable, nor in the iOS Simulator, so check it on a real device as an owner check.
- Otherwise use a small banner or store button in the first phone viewport, never a full-screen dialog.
- If the apps are not published, or the spec says no store links yet, add no links. Record a launch follow-up and pick another candidate.

### 4.7 Copy you never rewrite here

These are proposal only, never the bold change: exam or test questions, answers and explanations, and rule wording that must match an official source; legal, consent and privacy text; required subscription disclosures (they may become clearer, never shorter or vaguer); text owned by a provider or the OS; user-entered names; any text tied to an open owner question. The project file lists the project's own items.

## 5. Proof

Proof format shown to the owner:
- A slider compare per pair, 780 px wide WebP at quality 82, 300 KB at most each (house rule), with Light, Dark and device tabs; `after/parity-<state>.png` for every state of a twin change.
- Motion and flows: stacked H.264 clips (8 s and 3 MB at most, house rule) with "Play both", a timing table, and a 2 fps contact sheet for the judges.
- A first-run video from app open to the value moment, before and after, on both platforms when the change touches first run; thumbnails of the iPhone Duo poses when captured.

Before a pair is published:
- Run the project's pixel-diff tool (or the diff in `scripts/png.mjs`) on before and after, allowing only the changed region. Differences outside it mean the states differ: recapture.
- For a change to a shared component, token or string, also capture every screen that uses it and diff them, masking the clock. Any unexplained difference outside the intended screens fails the run.

Gates for this type (all pass or fail):
- Targets: 44x44 pt on iOS (HIG Accessibility), 48x48 dp on Android (Android accessibility help).
- Contrast: 4.5:1 for text, 3:1 for marks (WCAG 1.4.3, 1.4.11).
- Largest text: AX5 on iOS (HIG Typography) and font scale 2.0 on Android (Android 14 features), with no clipped text and no lost action.
- Accessibility failure counts may not rise.
- No new bans tells, and no Material-only idiom on a mirror-iOS Android app.
- Every twin shows the change.
- The "HIG checked" table exists, and every after row passes.

Proxy tests:
- Taps, typed characters and seconds to the value moment, before and after, from the walk. Success may not drop, and the median steps must fall.
- First-click: 5 trials per version on Small (pass at 4 of 5), 10 on Medium and Large (pass at 8 of 10), and not lower than the before (house rule).
- Five-second: 3 readers per version on Small, 5 on Medium and Large; pass when the after's total is higher and it is lower on no question (house rule).

Lines PROOF.md always carries for this type:
- "Store review risk: <low, medium or high>" with guideline IDs, when a store, paywall, login, permission, push or review surface is touched.
- "ONE-SHOT: yes or no", and the rollout (phased release or staged rollout) when yes.
- "Minors checked: <result>".
- The live metric to watch after release and where it is read, or "No metric sees this yet" with the smallest aggregate count that would, as a separate proposal. Never add analytics, events, IDs or flags to measure the change.
- Accessibility Nutrition Labels: the change must not break a label the app already claims. Claiming a new one is the owner's decision.
- "Retake needed" when store screenshots go stale.
- Owner checks: anything only a real phone shows (the Smart App Banner, haptics, real notification delivery).

Claim tags: a lab number before and after with its command is MEASURED, an agent test score is PROXY, a business effect is HYPOTHESIS. Write "expected to raise <metric> because <evidence>" and name where the metric would be read after release. Label every agent test "agent test, not user research".

## 6. Sources

Sources:

When this applies and Look:
- https://developer.apple.com/design/human-interface-guidelines/layout
- https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications
- https://developer.apple.com/design/human-interface-guidelines/designing-for-iphone-duo
- https://developer.apple.com/help/app-store-connect/manage-app-accessibility/larger-text-evaluation-criteria
- https://developer.android.com/about/versions/14/features
- https://developer.android.com/about/versions/15/behavior-changes-15#edge-to-edge
- https://developer.android.com/about/versions/16/behavior-changes-16
- https://android.googlesource.com/platform/frameworks/base/+/master/packages/SystemUI/docs/demo_mode.md
- https://gs.statcounter.com/os-market-share/mobile/
- https://webkit.org/blog/6784/new-video-policies-for-ios/
- https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/
- https://www.nngroup.com/articles/cognitive-walkthroughs/
- https://developer.apple.com/design/whats-new/
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/design-principles.json
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/accessibility.json
- https://developer.android.com/develop/ui/views/notifications/notification-permission
- `xcrun simctl help status_bar`, `xcrun simctl help ui`, `xcrun simctl help io` (local)

Moves:
- https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker/
- https://developer.apple.com/documentation/usernotifications/asking-permission-to-use-notifications
- https://www.nngroup.com/articles/empty-state-interface-design/
- https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews
- https://blog.curtisherbert.com/slopes-diaries-39-risky-business/
- https://developer.apple.com/design/human-interface-guidelines/live-activities
- https://developer.apple.com/documentation/eventkit/accessing-the-event-store
- https://developer.apple.com/design/human-interface-guidelines/onboarding

Limits:
- https://developer.apple.com/design/human-interface-guidelines/privacy
- https://developer.android.com/training/permissions/requesting
- https://developer.apple.com/app-store/review/guidelines/
- https://developer.apple.com/documentation/storekit/requestreviewaction
- https://developer.apple.com/documentation/storekit/requesting-app-store-reviews
- https://developer.android.com/guide/playcore/in-app-review
- https://developer.apple.com/help/app-store-connect/update-your-app/release-a-version-update-in-phases/
- https://developer.apple.com/design/human-interface-guidelines/managing-notifications
- https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors
- https://commission.europa.eu/law/law-topic/consumer-protection-law/review-eu-consumer-law_en
- https://developer.apple.com/design/human-interface-guidelines/gestures
- https://www.w3.org/TR/WCAG22/ (2.5.1, 2.5.2, 2.5.7)
- https://developer.apple.com/design/human-interface-guidelines/materials
- https://developer.apple.com/app-store/subscriptions/
- https://support.google.com/googleplay/android-developer/answer/9900533
- https://support.google.com/googleplay/android-developer/answer/9898842
- https://developer.apple.com/app-store/product-page-optimization/
- https://developer.apple.com/app-store/product-page/
- https://support.google.com/googleplay/android-developer/answer/6227309 (text experiments: UNVERIFIED)
- https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information
- https://developer.apple.com/tutorials/data/documentation/webkit/promoting-apps-with-smart-app-banners.json
- https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials
- https://www.revenuecat.com/state-of-subscription-apps-2025
- https://www.revenuecat.com/state-of-subscription-apps-2026/

Proof:
- https://developer.apple.com/design/human-interface-guidelines/accessibility
- https://developer.apple.com/design/human-interface-guidelines/typography
- https://support.google.com/accessibility/android/answer/7101858
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels
- https://www.evanmiller.org/how-not-to-run-an-ab-test.html
- https://www.nngroup.com/articles/synthetic-users/
- https://martinfowler.com/articles/feature-toggles.html
