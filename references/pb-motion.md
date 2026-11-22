# Playbook: motion, haptics and sound

Read this file when the target's type is `motion`, or when the picked change adds or changes an animation, a haptic or a sound. Motion is proven with video, frame numbers and an acceptance gate, never with a still.

Contents:
1. When this applies
2. Look: sources, frequency, commit moments, recording
3. Moves: the purpose gate, numbers, haptics, sound
4. Limits: bans, Reduce Motion contract, input, frame rate
5. Proof: the proof set, the acceptance gate, owner checks, claims
6. Sources

---

## 1. When this applies

- Type `motion`: a transition, a feedback animation, a scene, a haptic or a sound in a running app or page.
- Any other type whose picked change adds or changes motion, haptics or sound also runs sections 4 and 5.
- The goal is feedback, clarity or perceived speed. Reason: motion that serves none of these is decoration, and decoration fails the purpose gate.
- A high-frequency target (used 100 or more times a day, or a keyboard action) is not a motion target. Pick another lever. Reason: the frequency rule in section 3 removes motion there.

## 2. Look: sources, frequency, commit moments, recording

### Read the motion sources first
- Read the project's design system, motion spec and the QA motion table before you choose any value. The project file names them.
- List every duration and curve already in the code for the touched element. Reuse one when it fits. Reason: a bold pass that invents one more curve makes the product less consistent and breaks platform parity.
- If the project has no motion tokens, a new value is a question for the owner.

### Frequency of the moment
Write how often a user meets the moment: 100 or more times a day, tens of times a day, occasional, or rare. Section 3 sets what each allows.

### Commit moments
- List the target's commit points (pay, book, send, confirm, finish). For each, write what the user sees, feels and hears in the 300 ms after (house rule).
- A commit moment with no visible success state, no haptic and no settled end frame is a top candidate. Reason: commit moments are where feedback pays most.

### Capture matrix
- Record before and after of the same action from the same state, in H.264.
  - iOS: `xcrun simctl io <udid> recordVideo --codec=h264 before.mp4`. The default codec is HEVC, which a phone page may not play.
  - Android: `adb shell screenrecord`, on your own emulator only.
  - Web: DevTools `screencast_start` and `screencast_stop`.
- Record each version twice: with Reduce Motion off and on. On the web, set `prefersReducedMotion` in the same `emulate` call as the viewport.
- Scenes that only move under a driver need the project's autoplay driver, or the recording is blank. The project file names it.
- Capture every interruption case from section 5 as its own clip.
- Copy the project's motion recipes when it has them (the QA motion reference, sections Commands and Reading the frames). Do not rewrite them. Reason: new ffmpeg lines break quietly (the HEVC default, `-vsync` missing in newer ffmpeg, `drawtext` missing in some builds).

Sources:
- https://webkit.org/blog/6784/new-video-policies-for-ios/
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json

## 3. Moves: the purpose gate, numbers, haptics, sound

### Purpose gate
A motion, haptic or sound change ships only if it does one of these jobs, named in CHANGE.md:
1. Feedback: the input registered.
2. State change: what changed, and where it went.
3. Spatial continuity: where a screen came from and goes back to.
4. Attention: one restrained cue toward the next step, played once, never looped.
5. Perceived wait: it makes a real wait feel shorter.
- Decoration alone fails. The meaning is also shown in text, an icon or a haptic. Reason: Apple says not to add motion for its own sake, and animated graphics often fail to beat static ones (Tversky et al. 2002).

### Frequency rule
- 100 or more times a day, or keyboard actions: no animation.
- Tens of times a day (tabs, rows, toggles): remove or reduce sharply, and prefer the system animation.
- Occasional (sheets, alerts, confirmations): standard motion.
- Rare (a first booking, a passed exam, a milestone): expressive delight is allowed.
- At most 1 new animation per change, tied to a real event. Reason: past runs piled sound, haptics and confetti onto one screen until the owner asked to remove them.
- Motion the project's spec already sets stays as specified. Changing it is an owner decision.

### Moves, and when each fits
- Commit-moment feedback. Fits a commit point with no visible success state. For a slide or hold-to-confirm: a light tick when the knob crosses the commit point (a reverse tick if it goes back); on release past it, the knob locks, the label changes to the done state, and one success haptic plays; on failure, a short settle-back (no shake under Reduce Motion) and one error haptic. Keep the visible tap path and the screen-reader path.
- Replace a custom transition with the platform's own. Fits navigation (push, sheet, alert, tab) that uses an invented transition the spec does not define.
- Remove or shorten motion on a frequent action. Fits anything used tens of times a day. Often the boldest motion change is less motion.
- A state-change cue. Fits when users miss what changed after an action: animate the changed element only, once.
- Perceived-wait motion. Fits a real wait over 1 s: a progress cue tied to real progress. Progress-bar styling changes perceived duration (Harrison, Yeo and Hudson, CHI 2010); cite no percentage you have not read in the paper.

### Numbers
Defaults from NN/g's animation-duration article and Emil Kowalski's animation standards, unless marked house rule; the project's spec wins.
- Press feedback 100 to 160 ms, scale 0.97 (0.95 to 0.98), pressed state on touch down (house rule).
- Small state change about 100 ms. Tooltip or popover 125 to 200 ms. Menu 150 to 250 ms.
- Sheet, modal or drawer 200 to 500 ms; 400 ms is already very slow, and 500 ms drags.
- Exit a little shorter than enter (for example 300 ms in, 200 to 250 ms out).
- Easing: enter or leave with ease-out; move on screen with ease-in-out; never ease-in for UI; linear only for constant motion.
- Springs (SwiftUI duration and bounce): bounce 0 when unsure (Apple's default); about 0.15 is brisk; about 0.3 is clearly bouncy and fits the end of a gesture; above about 0.4 is not for UI (house rule, from Apple's advice to be cautious).
- Never animate from scale 0. Start at 0.9 to 0.97 with opacity 0.
- Stagger 30 to 80 ms, a few items only, never blocking input (house rule).
- Chain the next step on the completion handler, so its timing follows the perceived end.

### One curve on every platform
Write values once in the spec and copy them; never retune per platform by eye. Reason: retuning by eye breaks parity between twins. Illustrative, not a template:
- Curve: SwiftUI `.timingCurve(0.32, 0.72, 0, 1, duration: 0.42)`; Compose `tween(420, easing = CubicBezierEasing(0.32f, 0.72f, 0f, 1f))`; CSS `transition: transform 420ms cubic-bezier(.32,.72,0,1)`.
- Spring (mass 1): SwiftUI `.spring(duration: d, bounce: b)` gives stiffness (2*pi/d)^2 and damping ratio 1 - b. Compose `spring(dampingRatio = 1 - b, stiffness = (2*pi/d)^2)`; for d 0.5 and b 0.3 that is stiffness 157.9 and ratio 0.7. Web: a spring library, or a `linear()` easing sampled from it.
- Use the platform's own transition for navigation unless the spec defines a custom one. Never invent a new custom page transition. On a cross-platform product, the reference platform's motion wins; the project file names it.

### Motion spec block
Write one per moving element before building. In a spec-first project it goes into the story spec.
`Trigger | Element and property | From-to | Duration and curve or spring | Delay and stagger | Interrupted (reverse, tap again, background) | Reduce Motion replacement | Haptic (iOS pattern / Android constant / fallback) | Sound (file or none; follows the silent switch) | Source of each number (spec line, existing code, or new = owner decision)`

### Haptics
- One haptic per meaningful event, on the same frame as its visual change. None on scroll or routine taps. Frequent events get the softest pattern.
- Use the system's meaning; never use a pattern to mean something else.

| Event | iOS (`.sensoryFeedback` / UIKit) | Android (`HapticFeedbackConstants`) |
|---|---|---|
| Value steps (picker, slider, stars) | `.selection` | `SEGMENT_TICK` (API 34), else `CLOCK_TICK` |
| Gesture crosses its commit point | `.impact(weight: .light)` or `.selection` | `GESTURE_THRESHOLD_ACTIVATE` / `_DEACTIVATE` (API 34), else `CLOCK_TICK` |
| Action succeeded | `.success` | `CONFIRM` (API 30), else none |
| Action failed | `.error` | `REJECT` (API 30), else none |
| Long press opens a menu | system default | `LONG_PRESS` |

- Write the fallback for the app's minSdk.
- Never use one-shot vibrations (`Vibrator.vibrate(ms)`, `createOneShot`) for touch feedback. Choose no haptic over a buzzy one.
- Read Reduce Motion and haptics separately: do not tie haptics to Reduce Motion in new work. Where a project already does, keep it and raise it as an owner decision. No Apple or Android source asks for the link.
- The app works fully with haptics off.

### Sound
- No sound on routine utility actions. Sound only where the product already uses it (learning feedback, a rare celebration) or the spec asks for it.
- iOS: AVAudioSession category `.ambient`. It obeys the silent switch, mixes with other audio and never stops the user's music.
- Every sound has a matching visual and, where it fits, a haptic. Sound is never the only signal.
- One short, quiet cue per event. Never loop.

Sources:
- https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json
- https://www.nngroup.com/articles/animation-purpose-ux/
- https://www.nngroup.com/articles/animation-duration/
- https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md
- https://emilkowal.ski/ui/you-dont-need-animations
- https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf (summary only)
- https://developer.apple.com/videos/play/wwdc2023/10158/
- https://developer.apple.com/documentation/swiftui/spring
- https://www.figlab.com/research/2010/faster-progress-bars
- https://developer.apple.com/design/human-interface-guidelines/playing-haptics
- https://developer.android.com/develop/ui/views/haptics/haptics-principles
- https://developer.android.com/reference/android/view/HapticFeedbackConstants
- https://developer.apple.com/documentation/swiftui/view/sensoryfeedback(_:trigger:)
- https://developer.apple.com/design/human-interface-guidelines/playing-audio

## 4. Limits: bans, Reduce Motion contract, input, frame rate

### Motion bans
These add to the Motion section of /craft's `anti-patterns.md` (fade-up on scroll, linear or uniform easing, bouncing in, letter-by-letter fades, parallax on everything):
- staggered entrances on every list or screen, unless the spec sets them;
- a bounce over 0.4 on UI, or scale from 0;
- infinite pulsing or glowing calls to action;
- flashing countdowns, or motion used for urgency;
- animated gradient or blob backgrounds;
- typewriter text;
- confetti or a celebration on routine success;
- ease-in on entrances;
- a custom page transition replacing the platform's own;
- a haptic on every tap;
- a sound with no matching visual.

### Reduce Motion contract
Write it before building. Classify each animation by Apple's Reduced Motion types: depth (parallax, animated blur, depth of field), multi-axis, multi-speed, spin or vortex, scaling, peripheral, ongoing (autoplay, carousel), decorative, meaningful. With Reduce Motion on:
- Replace movement on x, y and z, zoom, scale, parallax, spin, shake and bounce with a cross-fade of 250 ms or less, or an instant change.
- Tighten springs so nothing bounces. Do not animate into or out of blurs.
- Keep opacity and colour changes.
- Keep motion that is the content (for example a scene that explains a rule), but render it as a dissolve, a highlight fade or a colour shift.
- Remove looping and decorative motion: pulses, breathing, confetti, shimmer.
- Spinners keep turning.
- Never remove all motion. Apple warns that this makes an app harder to follow.
Also:
- Motion that starts by itself, lasts over 5 s and sits beside other content needs a way to pause, stop or hide it (WCAG 2.2.2).
- At most 3 flashes in any 1 s (WCAG 2.3.1).
- Honour Reduce Transparency (an opaque ground), Prefer Cross-Fade Transitions (`UIAccessibility.prefersCrossFadeTransitions`) and `prefers-reduced-motion` on the web.
- Read each setting through the project's helper, never a new check per screen. The defaults are SwiftUI `accessibilityReduceMotion`, Android `ANIMATOR_DURATION_SCALE == 0`, and CSS `@media (prefers-reduced-motion: reduce)`.
Reason: a motion change that only works with motion on fails WCAG 2.3.3 (AAA, guidance) and many projects' own rules. 35.4% of US adults aged 40 and over showed vestibular dysfunction on a balance test (Agrawal et al. 2009; a balance test, not a screen-motion test).

### Never block input
- The user can act at any time during motion. No animation disables a button or waits before accepting a tap. Tapping again or going back mid-move works.
- Gesture-driven moves use springs, so they keep the finger's velocity.
- No entrance animation on the first screen's main content or call to action.
- On the web, the LCP element never starts at opacity 0 or off screen. Reason: Chromium does not count an opacity-0 element as an LCP candidate.
- On the web, animate only transform and opacity (clip-path where needed), never top, left, width, height, margin or padding.
- No loading indicator that shows for under 300 ms, and no skeleton shimmer for loads that usually take under 300 ms (house rule).

### Frame rate
- Name what draws the motion and its cap before you claim a rate. UIKit, SwiftUI, Core Animation and Compose system animations are paced by the system.
- On iPhone, custom `CADisplayLink` or `CAAnimation` rates above 60 Hz need `CADisableMinimumFrameDurationOnPhone = true` plus `preferredFrameRateRange`.
- Embedded WKWebView content stays at 60 fps on iPhone (WebKit bug 294338, open).
- Low Power Mode, heat and Limit Frame Rate turn off rates above 60 Hz.
- Drive custom motion by elapsed time (iOS `targetTimestamp`), never by frame count, and cap the time step.
- Step any simulation at 30, 60 and 120 fps in a test and assert no jump between frames. The project file names the test command.
- Smoothness at 120 Hz, dropped frames, touch latency, haptics and sound can only be judged on a phone. List them as owner checks; never pass them from a simulator recording.

Sources:
- https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria
- https://developer.apple.com/design/human-interface-guidelines/accessibility
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html
- https://developer.apple.com/documentation/uikit/uiaccessibility/preferscrossfadetransitions
- https://pubmed.ncbi.nlm.nih.gov/19468085/
- https://developer.apple.com/design/human-interface-guidelines/motion
- https://web.dev/articles/lcp
- https://web.dev/articles/animations-guide
- https://bugs.webkit.org/show_bug.cgi?id=294338
- https://developer.apple.com/tutorials/data/documentation/quartzcore/optimizing-iphone-and-ipad-apps-to-support-promotion-displays.md
- https://developer.apple.com/documentation/quartzcore/cadisplaylink/preferredframespersecond
- https://support.apple.com/en-asia/guide/iphone/motion-iph0b691d3ed/15/ios

## 5. Proof: the proof set, the acceptance gate, owner checks, claims

### The proof set
1. Before and after recordings of the same action in the same state, in H.264.
2. One side-by-side clip, before on the left and after on the right, both cut at their first moving frame.
3. Frame sheets at 60 fps, 12 tiles per sheet, plus full-size first and last frames.
4. For the judges, contact sheets at 2 fps, so they never need to play video.
5. A timing table for anything that moves: the time to the first interactive control and to each step, before and after. Flag any wait the user cannot skip. Reason: the HIG says not to make people wait for an animation before they can act; it gives no millisecond threshold.
6. The same set with Reduce Motion on.

- Read frame times with `ffprobe -show_entries frame=pts_time` on the original recording. Resample with `fps=60` only to make the comparison video. Reason: resampling hides or shifts frames.
- Write the claim as one measurable sentence and test that sentence. Motion realism: the maximum heading change per frame, the peak-to-median speed ratio and acceleration limits, on every variant. Faster: the measured ms to first interaction, before and after.
- Check every variant by script when possible. Otherwise check by eye a stratified sample of at least 10% or 10 items (house rule), and list them. Reason: a past run claimed realistic movement and checked only "no errors, no overlaps"; later commits found 80-degree snaps and 9x speed surges.

### Acceptance gate
All lines pass. A line that cannot be measured here is listed as an owner check and never reported as passed.
- The end frame equals the same screen reached without motion: 0 changed pixels, with the status bar masked.
- Each duration is within 33 ms (2 frames at 60 fps) of the written value, and iOS and Android are within 33 ms of each other.
- 0 blank, black or white flash, jump, pop or freeze frames.
- 3 interruption cases pass: double tap the trigger, reverse mid-move, and background then return mid-move. Each ends on one valid screen, with no leftover dim layer or sheet.
- With Reduce Motion on, the end frame is the same as with it off, and the movement listed in section 4 became a cross-fade of 250 ms or less, or an instant change.
- No new long task over 50 ms on the web during the move, and no main-thread block over 100 ms on iOS (house rule).
- On the web, LCP 2.5 s or less, INP 200 ms or less and CLS 0.1 or less, before and after.
- A unit test asserts that each haptic fires once per event.

### Haptics as code
- iOS: drive `.sensoryFeedback` by an explicit trigger value. Unit-test that it changes exactly once per event (once per threshold crossing, not on every drag frame).
- Android: put the haptic behind an interface, or provide a fake `LocalHapticFeedback` in a UI test, and assert the type and the call count.
- Optional and UNVERIFIED: `adb -s <serial> shell dumpsys vibrator_manager` on an emulator may list recent vibrations. An empty list proves nothing.

### Owner checks on a real phone
These are never reported as passed:
- each haptic fires, feels crisp and lands on its visual frame;
- each sound follows the silent switch and the volume;
- smoothness at 120 Hz.

### Clips for the proof page
- At most 8 s and 3 MB per clip. Normalise with `ffmpeg -y -i in.mp4 -t 8 -vf "scale=780:-2,fps=30" -c:v libx264 -pix_fmt yuv420p -crf 26 -movflags +faststart -an out.mp4`.
- Embed as `<video muted autoplay loop playsinline preload=metadata poster=...>`, with a "Play both" button that resets both clips to 0.
- Use gif_creator only for a click-through under 6 s, with the watermark, labels and progress bar off, and move the file from `~/Downloads` into the work folder.

### Claims
- A motion, haptic or sound change claims better perceived quality and clarity, proven by the clip, the gate and the judge scores.
- To claim a conversion effect, name the event that would measure it and its baseline (for example slide started against slide completed), and propose a test. Never state an unmeasured lift. Reason: vibrotactile feedback raised anticipated satisfaction but not purchase confidence in one study, and well-known animation case studies publish no lift number.

Sources:
- https://developer.apple.com/design/human-interface-guidelines/motion
- https://web.dev/articles/vitals
- https://web.dev/articles/optimize-long-tasks
- https://www.research.ed.ac.uk/en/publications/vibrotactile-feedback-in-m-commerce-stimulating-perceived-control/
- https://blog.duolingo.com/streak-milestone-design-animation
- https://developer.android.com/develop/ui/views/haptics/haptics-principles

## 6. Sources

Section sources sit at the end of each section. These apply to the whole file:
- https://developer.apple.com/design/human-interface-guidelines/motion
- https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria
