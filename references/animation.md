# Animation branch

Open this when a page needs more than hover and press feedback: an opening, a
headline reveal, a scroll scene or a page change. Every number marked *measured*
comes from recordings described at the end. The rest is advice, and says so.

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
| Scroll scene | A picture grows to full screen, then is covered | [scroll-scene.html](../examples/scroll-scene.html) |
| Answer to a hover, press or click | The thing touched moves, and grows into its own detail view | [response.html](../examples/response.html) |

Take the mechanism, never the look: the demos' night-sky subject, colours and layout
belong to them. Default to one signature scene. Connect additional scenes through a shared subject and a distinct visitor task.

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

## 4. Scroll scenes

- The page scrolls at its own speed. Nine of the 12 load a smooth-scroll library. It
  is common, not proven to help, so leave it out by default.
- One extra screen of scrolling for the movement, then a short hold.
- **No empty screen at the end.** Let the next section slide over the pinned one
  (`margin-top: -100svh` and a higher `z-index`), as the demo does.
- Start with something already visible, so the visitor sees that scrolling works.
- Use CSS scroll timelines inside `@supports (animation-timeline: view())`. Other
  browsers get the finished picture as an ordinary section.

## 5. Limits

- Move `transform`, `opacity` and `clip-path`. Never `width`, `height` or `top`.
- **No loader in front of the content.** Six award sites were still on their loading
  screen after more than 40 seconds on a second try in our test browser. Whatever
  they had built stayed hidden. Show real text and a still first.
- **Text and a still paint before any WebGL starts.** The first visit has to prepare
  the drawing code, and that can freeze the whole page. Two of our own test pages
  stayed blank for up to 5 and 7 seconds, then opened in under half a second the second
  time, so it is easy to miss. If it freezes for over a second, save the frames as images.
- Fading the main heading out of a pinned scene is fine. Hiding it with `visibility`
  or `inert` removes it for screen readers, so fade it with `opacity` alone.
- Any click, key or scroll finishes an opening. Play it once per visit.
- Content must be visible if the script fails. Hide words only from script.
- Reduced motion shows the *finished* state, not a slower version.
- Phone: hover effects only inside `@media (hover: hover)`. Check where the crop lands
  when a wide picture fills a tall screen.
- After a view opens, move the focus into it. On close, put it back.

## Experiential motion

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
2. Scroll the scene slowly, fast and backwards. Look for an empty or stuck screen.
3. Repeat at 390px wide, with reduced motion, and with JavaScript off.
4. Time the first paint in a **new browser profile**, on an ordinary laptop. Aim for
   under 2 seconds.
5. Remove the movement. If the page says the same thing, leave it out.

## Does it help?

Tested 30 December 2026 on eight pages: movement scored higher with this file, clearly
for freight and barely for the bakery. The bakery's overall score did not rise. Treat it as
promising, not proven. See [evidence.md](evidence.md).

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
