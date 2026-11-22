# Playbook: speed and offline

Read this file when the target's type is `speed`, or when the picked change adds media, fonts, animation, a network call or a loading state. A screen that answers at once, or keeps working on weak data, can be the biggest look-and-feel win. Speed is proven with a stopwatch protocol, fixed network profiles and budgets, never by eye on a fast network.

Contents:
1. When this applies
2. Look: tools, the stopwatch, profiles, capture
3. Moves, and when not to use them
4. Limits: never fake speed, scope, simulator honesty
5. Proof: runs, the pass rule, budgets, the failure path, video
6. Sources

---

## 1. When this applies

- Type `speed`: the speed or offline behaviour of something that runs (an app, a site, a panel).
- Any other type whose change adds media, fonts, animation, a network call or a loading state runs the proof in section 5. Reason: these are the changes that quietly make a screen slower.
- Speed is the bold change only for targets that run, and not when the user named a visual change. Spend at most 10 minutes timing the main flow on the throttled profile (house rule). Do not count cold launch on a simulator or emulator, because loader time dominates there.
- Make speed or resilience the change when one of these holds:
  - (a) the median tap-to-useful-content is over 1 s;
  - (b) a spinner or blank area shows for 300 ms or more on the main path (house rule);
  - (c) a user write waits on the network before the UI answers;
  - (d) the screen is empty or shows an error offline although the data is on the device.
- Otherwise record the numbers in metrics.json and move on.
- Context: NN/g's limits are 0.1 s for instant, 1 s for the flow of thought and 10 s for attention. Apple says under 100 ms is rarely noticed and a few hundred ms can feel unresponsive.

Sources:
- https://www.nngroup.com/articles/response-times-3-important-limits/
- https://developer.apple.com/tutorials/data/documentation/xcode/understanding-hangs-in-your-app.json

## 2. Look: tools, the stopwatch, profiles, capture

### Check the tools first
- Run `command -v xcrun ffmpeg node lighthouse hyperfine`, find `adb` and `emulator` under `~/Library/Android/sdk`, and use ToolSearch for the chrome-devtools tools. Say what is missing. Never invent a number.
- Web:
  - `performance_start_trace` (with reload, and ignoreCache for a cold load), then `performance_analyze_insight` for LCP, CLS and the LCP element.
  - `screencast_start` and `screencast_stop` for video.
  - `lighthouse_audit` only for accessibility, SEO and best practices, never for speed, because it excludes performance.
  - Do not download the Lighthouse CLI. Reason: a download needs approval, and the DevTools trace covers the need.
- iOS:
  - a Release build;
  - the first frame from the FrontBoard log (`xcrun simctl spawn <udid> log stream`);
  - main-thread blocks with `xcrun xctrace record --template 'Time Profiler'`.
- Android:
  - `adb shell am start -S -W <pkg>/<activity>` (TotalTime);
  - `dumpsys gfxinfo <pkg>` for janky and frozen frames.

### Find the blocking waits
- Grep the target for loading states: iOS `ProgressView`, Android `ProgressIndicator`, web `loading.tsx`, `Suspense` and the UI-language word for "loading".
- For each one, check whether it waits on the network or on local data. Reason: a spinner in front of local data is the cheapest speed win, and nobody has usually checked.

### The stopwatch
Write the start and end events before you measure. Reason: without fixed events you time different things and report false gains.
- Start: the tap.
  - Web: the input event's timestamp.
  - Android: the frame where the show_touches dot appears. Turn show_touches on on your own emulator and read it back.
  - iOS: the first changed frame after a scripted tap, or the `simctl launch` time.
- End: the first frame where the main content is readable and its main control shows enabled. Not the first frame, and not a skeleton.

### Profiles
Use the same profile before and after.
- Web: chrome-devtools `emulate` with networkConditions "Slow 4G", cpuThrottlingRate 4 and viewport "375x812x3,mobile,touch" in one call; each call replaces all settings. Then "Offline" after a warm load. Name the preset: it differs from Lighthouse's mobile profile (150 ms RTT, 1.6 Mbps down, 750 Kbps up, 4x CPU).
- Android: start your own emulator with `-netdelay umts -netspeed umts`; for weak data, `-netdelay edge -netspeed edge`. Use airplane mode only on your own emulator, and read it back.
- iOS: there is no per-simulator throttle. Point the app's base URLs at a loopback fault proxy: the QA skill's `fault-proxy.mjs`, used by path when the project has it, with the modes delay, hang, offline, reset, drop and error, aimed only at staging or loopback. If the build cannot point at it, mark the iOS throttle case "not run".
- Never install or turn on Network Link Conditioner, and never change macOS network settings. Reason: both throttle the whole Mac and every other session on it.
- The car case runs on every platform:
  - a 2 s delay on every call (house rule);
  - a drop in the middle of a write;
  - an offline cold start with the data already on the device.

### Capture matrix
- The main flow on each platform the target ships on, cold and warm kept apart, on each profile above.
- A recording of each run you report, kept for the side-by-side video.
- The offline state and the car case, as screenshots and recordings.
- `uptime` load next to each set of runs.

Sources:
- https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md
- https://developer.android.com/studio/run/emulator-commandline
- https://nshipster.com/network-link-conditioner/
- https://developer.android.com/topic/performance/vitals/launch-time
- https://developer.android.com/topic/performance/vitals/render
- https://developer.apple.com/tutorials/data/documentation/xcode/reducing-your-app-s-launch-time.json

## 3. Moves, and when not to use them

Pick one: the move that closes the largest measured gap.
1. Show local data first and refresh behind it. Not when stale data could cause harm (money, a changed appointment time) unless its age shows.
2. Optimistic UI for reversible writes. Not for payments, irreversible actions or server decisions; show "pending" there. On failure, roll back visibly and say why.
3. A local write with a queue and a visible sync state ("lazy writes"). Not for online-only writes: disable the action offline and say so.
4. A placeholder that matches the final layout (the same rows and count, no shift). Not for waits under 1 s, where NN/g found no difference and it can feel jarring. Show an indicator only from about 300 ms (house rule).
5. Prefetch the next likely screen (for example Next.js Link prefetch, where `loading.tsx` gives an instant prefetched state). Not on metered data for large payloads, not for anything with side effects, not for personal data the user may never open.
6. A launch screen nearly identical to the first screen, then a cached first frame. Never a branded splash.
- Other presentation moves: fetch off the main thread; remove a spinner in front of local data.

Sources:
- https://www.nngroup.com/articles/skeleton-screens/
- https://react.dev/reference/react/useOptimistic
- https://developer.android.com/topic/architecture/data-layer/offline-first
- https://nextjs.org/docs/app/api-reference/file-conventions/loading
- https://developer.apple.com/design/human-interface-guidelines/loading
- https://developer.apple.com/design/human-interface-guidelines/launching

## 4. Limits: never fake speed, scope, simulator honesty

### Never, for a speed change
- Show cached data as fresh. Show its age when it matters, with the product's own pattern; the project file names it.
- Hide a failed write. A write is confirmed, or it is marked failed where it belongs, with a retry.
- Add a third-party script, SDK, font CDN, analytics or dependency.
- Fake speed: minimum delays, progress not tied to real progress, longer animations to mask waits, a splash covering loading.
- Break Reduce Motion, screen-reader labels or layout stability (CLS 0.1 or less, and 0 movement of controls once shown).
- Run a timing or fault test against production, or touch another session's device or proxy port.
- Reason: shortcuts that look fast but break trust cost more than the wait they hide.

### Scope
- A speed move that changes what data the user sees (its age, scope or order), when a write counts as done, or anything in the project's open questions is a proposal. Reason: those are product decisions, not presentation.
- A pure presentation move (a matching placeholder, a fetch off the main thread, a prefetched route state, a spinner removed in front of local data) still follows the project's own story workflow.

### Simulator honesty
- Simulators and emulators prove order, layout and relative change, not phone speed. Reason: an emulator may render in software and show every frame as janky, and most of a simulator's launch time can be the loader.
- Release builds only (non-debuggable on Android).
- On the Android emulator, run the system Settings app in turn with the target and report the target relative to Settings. Never quote an absolute emulator time as the phone's.
- Label every number with where it came from, for example `[iOS simulator, Release, Mac load 4.1]`.
- Smoothness, 120 Hz and touch latency are owner checks on a real phone.

Sources:
- https://developer.android.com/topic/performance/vitals/render
- https://web.dev/articles/cls

## 5. Proof: runs, the pass rule, budgets, the failure path, video

### Runs and the pass rule
- At least 5 runs before and 5 after on a local production build, never a dev server; the project file says how to build and start it on a free port. On shared staging, at most 3 runs per page. Reason: one timing is noise, and Lighthouse's docs say the median of 5 runs is about twice as stable as 1.
- The same build type, device, profile and data before and after. Cold and warm runs apart.
- Report a table with every raw value: `profile | state | before median (min to max) | after median (min to max) | change`.
- Pass: the after median is faster by at least 20% or 100 ms, whichever is larger, and the after maximum is below the before median (house rule). Otherwise write "no proven gain" and claim nothing about speed.

### Budgets
Official lines first; the project file adds its own.
- Web, at the 75th percentile of field data: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less. A lab run is an indicator only and says "lab". Lighthouse cannot measure INP, so report TBT as the lab stand-in.
- Web change budget (house rule). A change fails if:
  - LCP goes over 2.5 s or gets more than 10% worse;
  - load CLS goes over 0.1 or rises by more than 0.02;
  - TBT rises by more than 50 ms;
  - more than 100 KB extra is transferred;
  - any new third-party request appears.
- A new LCP image gets width and height and `fetchpriority="high"`, and is never lazy-loaded. The LCP element never starts at opacity 0 or off screen.
- Any tap: feedback under 100 ms. Over 1 s: a moving indicator or a layout-matched placeholder by the 1 s mark (house rule). No indicator that shows for under 300 ms (house rule). Over 10 s: progress plus a way to stop (NN/g).
- iOS: Apple's tools report a hang when the main run loop is blocked for over 250 ms. WWDC19 sets a goal of a first frame within 400 ms on a device.
- Android: a slow frame takes over 16 ms, a frozen frame over 700 ms, and an ANR comes at 5 s without a response to input. Play's overall bad-behaviour lines are a 0.47% user-perceived ANR rate and a 1.09% crash rate.
- The user can act during any motion; no animation disables a button or delays a tap.
- A speed change moves a number across a line, or improves it by at least 20% (house rule).

### Failure-path proof
Any change to when or how data is written needs each of these, each with a failing test first:
- (a) an offline write, the app killed and relaunched: the write is still there, with the same waiting count;
- (b) the server rejects it (proxy `error:409`, `error:500`): the UI rolls back or marks it failed where it lives, in the UI language, with a retry;
- (c) a drop mid-request, then a retry: exactly one record (idempotent);
- (d) a 10 s delay (the NN/g attention limit): progress shows and the user can leave;
- (e) back online: the queue drains and the sync state clears.
If any of these cannot be done in this session, ship the read-side move instead. Reason: an unproven write path loses user data.

### Visible proof
A speed change does not show in a still.
- A side-by-side video cut at the tap: `ffmpeg -i before.mp4 -i after.mp4 -filter_complex "[0:v]fps=60,scale=-2:1280[a];[1:v]fps=60,scale=-2:1280[b];[a][b]hstack" -an side-by-side.mp4`.
- A filmstrip at 100 ms steps for the first 3 s: `ffmpeg -i X.mp4 -vf "fps=10,scale=240:-2,tile=10x3" -frames:v 1 X-strip.png`.
- Frame times from the original recording with `ffprobe -show_entries frame=pts_time`. Use `fps=60` resampling only for the comparison video.
- The numbers table, and the trace files saved next to the recordings.
- Judges get the videos and the table, not the code.

### Evidence about speed and business
Outside numbers give direction only, never a gate or a prediction. Never write "will increase conversions by X%".
- "Milliseconds Make Millions" (55 and Deloitte, commissioned by Google): 37 brand sites, observational. 0.1 s faster on mobile went with +8.4% retail and +10.1% travel conversions. One metric it used, FMP, is deprecated.
- Vodafone A/B test: 31% better LCP, 8% more sales.
- Redbus: 80 to 100% higher mobile conversion after several changes; no A/B test is described.
- Google, March 2016, about 3,700 sites: 53% of mobile visits likely abandoned when loading takes over 3 s.
- UNVERIFIED and not used: the Viget skeleton-screen study (HTTP 429).

Sources:
- https://github.com/GoogleChrome/lighthouse/blob/main/docs/variability.md
- https://web.dev/articles/vitals
- https://web.dev/articles/lcp
- https://web.dev/articles/inp
- https://web.dev/articles/optimize-lcp
- https://web.dev/articles/optimize-cls
- https://developer.apple.com/videos/play/wwdc2019/423/
- https://developer.android.com/topic/performance/vitals
- https://developer.android.com/topic/performance/vitals/render
- https://www.nngroup.com/articles/response-times-3-important-limits/
- https://web.dev/case-studies/milliseconds-make-millions
- https://web.dev/case-studies/vitals-business-impact
- https://web.dev/case-studies/vodafone
- https://blog.google/products/admanager/the-need-for-mobile-speed/

## 6. Sources

Section sources sit at the end of each section. These apply to the whole file:
- https://web.dev/articles/vitals
- https://www.nngroup.com/articles/response-times-3-important-limits/
