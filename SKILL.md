---
name: award-winning-site
description: Designs, builds, redesigns, critiques and audits marketing, product and portfolio websites to the standard Awwwards juries score, using rules measured on premium brands, 22 Fortune 500 sites and 71 award score sheets. Use when asked for an award-winning, Awwwards-level, premium or luxury site, for cinematic scrolling, camera continuity, animation performance, web animation or art direction, when a page looks generic, cartoonish, stretched or cluttered, or when a site needs scoring before launch.
---

# Award-winning site

Big brands teach polish: restraint, photography, clear type, quiet controls. Award
winners teach distinctiveness: one idea that could belong to nobody else. You need
both. No skill can promise an award, because a jury decides.

## 0. Know the job

Work out the visitor, the one goal, the existing identity and the pictures available.
Ask only about gaps that would change the design. In an existing project, read its
routes, components, tokens and tests before editing.

| Job | What to do, and where to stop |
|---|---|
| Critique | Look at the rendered page first. Rank the findings, each with a fix. Edit nothing. |
| Audit | Reproduce each failure. Say what was not tested. Edit nothing. |
| Design | Deliver the concept with its states and phone version. |
| Build | Steps 1 to 6, in the project's own stack. |
| Redesign | Capture the page before. Keep what works and every integration. Compare after. |
| Animation only | Change only that movement. Read [animation](references/animation.md). |

A screenshot shows looks only. Do not judge speed, keyboard use or hidden states from it.

**When rules collide:** the user's words come first, then the
firm rules below, then everything else, which is a starting point you may leave for a
visible benefit.

## 1. Find the idea before the layout

Write five different sentences: **"This is the site where ___."** Be suspicious of the
first, because three designers given one brief usually write the same one. Look to the
client's city, craft, language and street before looking at other websites. For a new
identity, develop them with [creative direction](references/creative-direction.md).

Choose the one that passes all three:

1. It would make no sense with a competitor's logo on it.
2. A visitor can see or do it within five seconds.
3. It can return at least twice, for example in the opening, a transition and the ending.

"Smooth animations", "dark and premium" and "3D" are techniques, not ideas. 53% of
recent winners are tagged Animation, against 61% of entries that won nothing.
Keep the frame familiar while the idea is new: menu, price and button go where people
expect them.

Then choose the volume. **Quiet**: a calm ground and one rich object, for products that
are beautiful on their own. **Loud**: one strong ground colour and big type, for culture,
consumer goods and subjects with nothing beautiful to show. Loud never means more things.

## 2. Check the pictures

Image quality sets the ceiling. Look at every picture at full size before designing
around it. If a set does not match in light, angle and background, say so early. Commit
to one visual world, and label drawings as drawings. More in
[art direction](references/art-direction.md).

## 3. Firm rules

These come from measured sites or from corrections by the people this was built for.
Break one only when the user asks.

- **First screen: one subject, one headline, one supporting line, one main action.** At
  most about 35 words and 8 pieces of text, not counting the header. Count them. The
  exception is one field when that is why people come, such as tracking or search.
- **Let the picture be the control.** Tapping a loaf chooses it, dragging the truck moves
  the hour. Forms, price lists and small print start on the second screen.
- **Keep one visual world.** For a conventional page use a consistent ground with at
  most one dramatic departure. In a continuous story, scenery and light can change
  completely. Carry a subject, sightline or material through each change.
- **Nothing is stretched.** Letters keep their natural width. Buttons are as wide as the
  label plus padding, 40 to 56px high, on phones too. One corner radius for the site.
- **One solid button** for the main action. Others are outlined, glass or plain text, two
  side by side at most.
- **Keep phone navigation reachable.** Fit a short menu on one screen. For many chapters,
  large text or a short viewport, let the list scroll inside the panel. Keep Close visible.
- **One signature movement.** A continuous camera journey counts as one movement.
  Give each shot one focal action. Coordinate supporting motion, light and depth with it.
- **Spending and sending need a yes first:** credits, downloads, publishing.

## 4. Starting points

- **Type:** one or two families, two weights. Headline 56 to 84px on desktop, 32 to 48px
  on a phone, two to eight words. Body 16 to 18px. See
  [typography](references/typography.md).
- **Colour:** two to four colours from the subject, plus neutrals. One accent, kept for
  actions and states.
- **Space:** 100 to 160px between sections on desktop, 64 to 112px on a phone. Separate
  with space first, then a hairline, and a box last. See
  [composition](references/composition.md).
- **Words:** say what it is, then what you can do. Buttons name the result: "Book a test
  drive". Say each fact once.
- **Your visitor's field:** finance, industry, software, retail and small companies differ.
  Read [industries](references/industries.md).

## 5. Make it work

Follow [responsive](references/responsive.md) for phones and
[interaction](references/interaction.md) for forms, states and focus.

**For an opening, headline reveal, scroll scene, page change or 3D, read
[animation](references/animation.md) first.** For immersive builds, redesigns and motion reviews, prioritize
[continuous cinematic stories](references/animation.md#4-continuous-cinematic-stories).
Use its camera, replay and frame pacing guidance ahead of generic reveal timings.

In every mode:

- For small interactions, start with 200 to 350ms, easing out. For isolated reveals,
  try 100 to 400ms once. Skip them on small screens when they delay reading.
- Text and a still picture paint before any film, loader or 3D starts.
- Honour `prefers-reduced-motion`. Anything moving by itself for over five seconds needs
  a pause button. Preserve native navigation and the visitor's control of scroll speed.

## 6. Look, then prove

Take full pages at 390, 820, 1440 and 2560px and look before reading code.

1. Where does the eye land first? Is that the right thing?
2. What can be removed? Do this twice on the first screen.
3. Is anything stretched, badly cropped, or nearly but not quite matching?
4. With the logo hidden, would you know whose site this is?
5. From across the room, is it striking or merely tidy? If tidy, make the subject bigger
   or better. Do not add things.
6. Zoomed out, is it one page or a stack of bands?

Then run `node scripts/audit.cjs PAGE NEW_FOLDER` and follow
[evaluation](references/evaluation.md). It scores design 40%, usability 30%, creativity
20% and content 10%. Report what was not tested, such as a real phone or Safari.

## Stop signs

Each came from a real site or a real correction:

- Stretched lettering, or buttons far wider than their label
- Slow fades holding back text the visitor is trying to read
- An intro that looks like a cartoon next to real photographs
- A scroll-progress line under the header
- A phone menu that hides links or traps the visitor away from Close
- Carousels of more than five slides, or that advance by themselves on a phone
- Cookie, location, chat or survey boxes covering the first screen
- A loader, or a blank page while 3D prepares, that hides the content
- A form, price list or second toolbar crowding the first screen
- Unmotivated changes of ground or a subject that resets at every chapter

## Where this comes from

Numbers, sources and limits are in [evidence](references/evidence.md). Read it when a rule
is questioned. Take principles from other sites, never their logos, fonts, photographs,
wording or recognisable layout. [measure.js](scripts/measure.js) summarises a page's
styles from the browser console. If a site refuses automated access, choose another.
