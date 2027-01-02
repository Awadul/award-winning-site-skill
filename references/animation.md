# Animation branch

Open this when a page needs more than hover and press feedback: an opening, a
headline reveal, a scroll scene or a page change. Every number marked *measured*
comes from recordings described at the end. The rest is advice, and says so.

**Cinematic brief?** Start with [continuous cinematic stories](#4-continuous-cinematic-stories) before choosing a demo.

## 1. Start with one sentence

Write: "**The [object] [does this], which shows [the headline].**" If you cannot, the
page does not need a big movement. Use the small ones in section 3 and stop.

Then keep that object. In 7 of the 12 sites watched, one thing travels between scenes
instead of each section having its own effect: posters gather into a carousel, then lie
flat as a grid; a dot grows until it is the next background; a small film becomes the
whole screen. This was the clearest habit shared by the best of them.

## 2. Pick the job, then the demo

| Job | Movement | Working demo |
|---|---|---|
| Opening | The name appears, then parts to let the picture open | [opening.html](../examples/opening.html) |
| Headline arrives | Words rise from behind an edge | [text-reveal.html](../examples/text-reveal.html) |
| Continuous story | Track one subject into contact, across the water and back | [continuous.html](../examples/continuous.html) |
| Isolated reveal | A picture grows to full screen, then is covered | [scroll-scene.html](../examples/scroll-scene.html) |
| Answer to a hover, press or click | The thing touched moves, and grows into its own detail view | [response.html](../examples/response.html) |

Take the mechanism, never the look: the demos' night-sky subject, colours and layout
belong to them. Choose one signature. A connected sequence can include several shots.

## 3. Timing

| Movement | Time | Curve |
|---|---|---|
| Press | 100 to 120ms | `ease-out` |
| Colour on hover | 150 to 300ms (*measured*) | `ease` |
| Movement on hover | 300 to 600ms (*measured*) | `cubic-bezier(.16,1,.3,1)` |
| Something leaving | about 200ms, faster than it arrived | `cubic-bezier(.4,0,1,1)` |
| Headline words | 450ms each, 20 to 40ms apart, all done by 800ms | `cubic-bezier(.16,1,.3,1)` |
| Opening | readable by 0.5s, finished by 2.5s | words as above, shapes `cubic-bezier(.65,.05,0,1)` |
| Scroll scene | tied to the scroll, no time of its own | `linear` |

- **Fast start, long soft landing.** `cubic-bezier(.16,1,.3,1)` was on 5 of the 13 sites seen.
  On most sites text had covered about 90% of its path by half time, so it reads early.
- **Award sites run slower than this table.** Their text typically takes 500 to 1000ms.
  Usability tests found that over 500ms feels slow, so the table keeps the winners'
  curve and shortens their time.
- **Rise from behind an edge** (`overflow: hidden` on the word) rather than fading a
  whole block. Move headlines only. Text people read stays still.

## 4. Continuous cinematic stories

Use this workflow first for immersive scrolling, connected chapters, camera
transitions, replay loops and stutter fixes. It takes precedence over the demo,
timing table and single-scene defaults. These are implementation lessons from
Astra's reviews of [Higanbana](https://github.com/Awadul/higanbana/tree/bbecec0),
separate from the observational study below. Adapt the mechanics to the subject.

### Prove the hardest shot first

Check what the source art actually supports. For each change of view, identify
the visible surfaces, pivot or joint, foreground mask, surface behind the subject,
contact shadow and light direction. Choose the simplest medium that can show it.

| Requested action | What to prepare |
|---|---|
| Slide, push in or change the crop | DOM or SVG layers with enough resolution and margin for the furthest move |
| Move a subject away from its background | Separate cutout and a clean background that fills the exposed area |
| Unfold bellows, orbit a product, curl petals | Mesh or matched views with the missing surfaces, pivots, normals and shadows |
| Let fabric react to air or contact | Constrained cloth with anchor points and collisions, or a baked simulation for reproducible scrubbing |

A single front photo cannot reveal the back of a camera. Identify missing art
before promising a shot. Build a live test of the most difficult transition at
both aspect ratios. If the geometry is unavailable, explain the approximation
and reframe around a supported angle. Keep a readable still as a fallback.

### Plan the camera before building sections

For each boundary, write down what the eye follows, where it lands, which
changes in depth, what the next view reveals and where text
clears the subject. Draw the halfway frame in portrait and landscape. If two
adjacent moves look interchangeable, change the camera's purpose. Only use a
foreground wipe when something in the scene actually crosses the lens.

| Higanbana handoff | How to connect the views |
|---|---|
| Opening through threshold | Push toward the watch pivot. Carry the dial's orientation and the figure's screen position into the wider world. |
| Silk into bloom | Follow a fold toward the flower. Let its trailing edge uncover petals already beginning to open. |
| Bloom into field | Keep the hero stem identifiable through the pullback. Reveal staggered rows by depth and parallax. |
| Field into river | Track one falling petal. Save the impact in water coordinates and reproject it as the camera moves. Start the ripple and wake there. |
| River into shore | Ease from the falling arc into lateral drift. Let the far bank resolve behind the same petal. |
| Return and replay | Grow the dial from the watch in the hand. Pass through it to the opening composition. |

Keep a persistent stage behind semantic chapters. The landscape, lighting,
scale and point of view can all change. Maintain one identity for each visible
subject across the boundary. Avoid restarting a silhouette, repeating a wipe
or stretching one background across the journey. For a vehicle, the same
principle might carry a wheel rim into an instrument dial while retaining the
selected trim and the direction of rotation.

### Drive the shot from one reversible position

1. Measure chapter offsets after layout and refresh them when layout changes.
   Between offsets a and b, use u = clamp((scrollY - a) / (b - a), 0, 1).
   Merge coincident stops. On a deep link, resize or restored scroll position,
   sample the current view directly. Skip entrance cues for chapters passed.
   Check the last stop against the maximum reachable scroll when the phone
   toolbar retracts. Give the final section enough height to reach its pose.
2. Sample camera, focal target, subject pose, occlusion, lighting and copy
   from the same progress. Match position and velocity across joins. For unequal
   spans, match the slope per scroll pixel, `(dPose/du) / (b - a)`, on both sides.
   Use shared tangents on measured distances. Ease to rest for intentional holds.
   Avoid stacking scroll smoothing, scrub delay and a second camera tween. Preserve native keyboard, touch and links.
3. Keep ambient motion on elapsed time. At a parked midpoint, hair, cloth
   and water may breathe while the camera and bloom stay anchored. Reverse
   through contact without spawning extra ripples or replaying entrance cues.
4. For dimensional fabric, pin attachment points, constrain stretch and bend,
   and step simulation at fixed intervals with bounded catch-up. Shape folds
   with wind, damping and grazing light. Rig petals at their bases with
   staggered curl, spread and tip motion. Preserve the flower's attachment
   during camera travel. Use depth layers and restrained atmospheric contrast
   to separate the subject from the distance.
5. Give replay temporary control of the same camera. Match the opening pose,
   framing, light and copy before resetting scroll and synchronizing the scroll
   controller. Bring the real opening text into position while hidden and
   fade it up before resetting. Hand control back once. Handle interruption
   and repeated clicks.
   If sound exists, keep one opt-in player alive across navigation and replay.
   Preserve playback position and pause state through jumps and reversals.

[Run the three-stop example](../examples/continuous.html). Follow the measured
offsets into the sampler, then the projection into the moon, reflection and
waterline. The return is an extra forward segment. The browser test below
exercises this example without changing the project's dependencies.

### Keep the display cadence stable

- Use one display-synchronized rendering loop. With GSAP and Lenis, advance
  Lenis from the ticker in milliseconds and disable its own automatic loop.
  Read layout before writing styles. Draw each changed pose once per tick.
- Measure display ticks before skipping idle work. Higanbana's deliberate
  33–45 ms clock holds looked like slow GPU frames to the quality controller.
  Never add a per-frame sleep to make a shot feel slower. Adjust travel or easing.
- Cache clock geometry, instance repeated details and flowers, cull distant
  work, warm materials before entry and move static gradient layers with
  transforms. Profile the expensive layer before sacrificing image quality.
- Keep projection and input coordinates current during mobile toolbar changes.
  Defer costly backing-store reallocations and quality changes until motion
  settles. Require sustained load and a recovery margin to avoid oscillation.
  Pause hidden work and release listeners, textures and buffers on teardown.

### Prove continuity

Record a cold pass and a warm pass on desktop and phone. Inspect every join
at both ends, quarters, midpoint and immediately around contact. Park, reverse,
scrub quickly, interrupt with the menu, jump by keyboard and replay twice.
Watch for duplicate figures, detached shadows, slipping pivots, covered text,
invisible focus targets and a one-frame flash on reset. Check the first input
after replay. Verify pause, reduced motion, script failure and WebGL loss with
readable static chapters and working navigation.

Pair recordings with frame intervals per transition, including median, p95,
worst stalls and resolution changes. Compare against the actual refresh period
under matched conditions. Identify emulation and distinguish JavaScript update
timing from displayed frames. Report remaining stalls and untested devices.
A screenshot can establish composition only.

Run `node tests/continuity.cjs` from the skill folder to check the example.
For a project, adapt the assertions to its subject and actual stop positions.
Run timing separately in one foreground tab without screenshot capture.
The layout audit runs concurrent browsers at desktop pixel density. Its narrow
viewports test layout only. Record the browser, viewport, input method, sample
count and what the timer measures before comparing runs.

### Isolated scroll reveals

For a single independent reveal, use these simpler defaults.

- The page scrolls at its own speed. Nine of the 12 load a smooth-scroll library. It
  is common, not proven to help, so leave it out by default.
- One extra screen of scrolling for the movement, then a short hold.
- Start with something already visible, so the visitor sees that scrolling works.
- Use CSS scroll timelines inside `@supports (animation-timeline: view())`. Other
  browsers get the finished picture as an ordinary section.

## 5. Limits

- For DOM animation, move `transform`, `opacity` and `clip-path`. Never `width`, `height` or `top`.
- **No loader in front of the content.** Six award sites were still on their loading
  screen after more than 40 seconds on a second try in our test browser. Whatever
  they had built stayed hidden. Show real text and a still first.
- **Text and a still paint before any WebGL starts.** The first visit has to prepare
  the drawing code, and that can freeze the whole page. Two of our own test pages
  stayed blank for up to 5 and 7 seconds, then opened in under half a second the second
  time, so it is easy to miss. If it freezes for over a second, save the frames as images.
- Keep semantic headings and chapter text in reading order. Mark decorative
  duplicates as hidden from assistive technology. Opacity alone leaves hidden
  controls clickable and tabbable. Keep controls in normal flow or make inactive
  control groups inert after moving focus out. Restore access when visible.
- Any click, key or scroll finishes an opening. Play it once per visit.
- Content must be visible if the script fails. Hide words only from script.
- Reduced motion shows each chapter in a stable state with direct links. Skip camera travel and replay animation.
- Phone: hover effects only inside `@media (hover: hover)`. Check where the crop lands
  when a wide picture fills a tall screen.
- After a view opens, move the focus into it. On close, put it back.

## 3D and configurators

Advice, not measured.

Storyboard camera position, subject, light and user control at each stop.
For a vehicle configurator, lock the camera while changing paint so reflections
remain comparable. When moving inside, keep the selected trim and give a direct
return to the exterior. Avoid simultaneous camera, material and lighting changes
unless the visitor can still track the selected feature.

Render a poster and semantic controls first. Defer the renderer and decode only
the next necessary texture. Cap pixel density on constrained devices, pause hidden
scenes and dispose unused resources. Test a cold load, rapid input and context loss.
If input stalls, reduce geometry or use matched stills. Offer the same choices with
buttons, keyboard and touch. Reduced motion should jump between stable views.

## 6. Check before finishing

1. Freeze it at the start, a third, two thirds and the end. Each still should look designed.
2. Scroll the scene slowly, fast and backwards. Look for a point where it gets stuck.
3. Repeat at 390px wide, with reduced motion, and with JavaScript off.
4. Time the first paint in a **new browser profile**, on an ordinary laptop. Aim for
   under 2 seconds.
5. Remove the movement. If the page says the same thing, leave it out.

## Does it help?

In an eight-page test on 30 December 2026, the earlier guide improved motion scores
clearly for freight and barely for the bakery. The bakery's overall score did not
rise. That study predates the continuous-story workflow. See [evidence.md](evidence.md).

## Where this comes from

24 sites opened on 30 December 2026, picked for a high animation mark or an
annual award. Frames were captured during loading, six scrolls and five hovers, and the
movements logged. Numbers: [../data/animation-measurements.csv](../data/animation-measurements.csv).

- **Watched while scrolling, 12:** Premotio, Lando Norris, Mana, The Content
  Architecture, Loopsii, Oui Will, Casa Momo, Quynh, Yogi Suria, Adam Perlis, Pangram
  Pangram and, partly, Autopilot. Arcs was seen on its first screen only.
- **Never got past loading, or an entry screen, 8:** Lusion, Igloo, Messenger,
  Persepolis, Griflan and Continuance were tried twice; Corn. Revolutionized and Kode
  once. A busy test computer may be partly to blame.
- **Gone or closed, 3:** Umami Land, the original Star Atlas site, Kiss Branding.
- **Limits.** One desktop browser, one visit. Canvas movement was seen but not timed.
  Twelve sites show what winners do, not that it is why they won. Pangram Pangram is
  almost still, and won Site of the Year.
