---
name: award-winning-site
description: Designs, redesigns and critiques marketing, product and portfolio websites to the standard Awwwards juries score, using rules measured on Porsche, BMW, Rolex, Casio and 22 Fortune 500 sites, plus 71 Awwwards score sheets and a comparison of winners with entries that won nothing. Use when asked for an award-winning, Awwwards-level, premium or luxury site, when a page looks generic, cartoonish, stretched or cluttered, or when a site needs scoring before launch.
---

# Award-winning site

Big brands and award winners are good at different things. You need both.

- **Big brands teach polish:** restraint, photography, clear type, quiet controls.
- **Winners teach distinctiveness:** one idea that could belong to nobody else.

Polish alone gives a site that is good and forgettable. No skill can promise an
award, because a jury decides. This one aims the work at what juries score.

- Measurements and sources: [references/evidence.md](references/evidence.md). Read
  it when you need a number, or when a rule here is questioned.
- Examples for finance, industry, software, retail and small companies:
  [references/industries.md](references/industries.md). Read it before Step 1.

## What is scored

| Criterion | Weight | What it means while building |
|---|---|---|
| Design | 40% | Type, spacing, colour and image quality agree on every screen |
| Usability | 30% | Fast, obvious, keyboard and phone friendly |
| Creativity | 20% | One memorable idea, carried through the whole page |
| Content | 10% | Real words and real pictures |

Targets, from the score sheets of 71 winners:

| Level | Overall score |
|---|---|
| Honorable Mention | 6.5 or more (official) |
| Site of the Day | 7.26 to 7.79 across 40 recent winners |
| Site of the Year | 7.52 to 8.40 across all 31 listed, middle score 7.96 |

What separates the best from the rest:

- **Design makes about half the difference.** Site of the Year winners lead on
  design and creativity by about 0.7 points and on content by about 0.65.
- **Usability is the entry ticket.** The lead there is only 0.25. A usable site
  does not win by being usable, but a careless one gives points away.
- **Usability is the weak spot.** All 31 scored lower on it than on design.

## Step 1: Find the idea before the layout

Write five different sentences: **"This is the site where ___."** Each must come
from the subject itself. Be suspicious of the first: three designers given the same
brief usually write the same one. Pick the one only this client could use, and look
to its city, craft, language and street for material before looking at other
websites. Examples:

- A racing driver's face shows through his own helmet (Lando Norris).
- A dog-care site you enter by bouncing a ball, led by one huge shaggy dog
  (Don't Board Me).
- A car showroom where you switch the lights on and off (AutoDrive).

Test it:

1. Would it still make sense with a competitor's logo on it? Then find another.
2. Can a visitor see or do it within five seconds?
3. Can it return at least twice, for example in the opening, a transition and the ending?

Two ways to find one:

- **Make the page the demo.** A font maker sets each poster in its own font.
- **Carry one shape** from the logo or product through the page (seen on two
  winners). A medicine company turns two logo dots into cells, then into the frame
  around a vial.

"Smooth animations", "dark and premium" and "3D" are techniques, not ideas. They
do not win by themselves: 53% of recent winners are tagged Animation, against 61%
of entries that won nothing. 3D or WebGL is commoner among winners, 65% against
46%, but nearly half the others have it too. Choose it only when the idea needs
it and the phone can run it.

Keep the frame familiar while the idea is new. In studies, people judge a page's
looks within 50ms and prefer simple pages that resemble what they expect. Be
original in the subject, and ordinary in where the menu, price and button are.

Then choose the volume, and say it in one line:

- **Quiet**: a calm ground, so the product supplies the flavour. For luxury, finance,
  medicine, craft, and anything whose product is beautiful on its own.
- **Loud**: one strong ground colour and big type. For culture, consumer goods,
  young companies, and subjects with nothing beautiful to show.

Volume is about colour and size, never quantity. A loud page says as little as a
quiet one. A quiet page needs one rich object on it, or it is only plain.

## Step 2: Check the pictures

Image quality sets the ceiling. Most brands studied lead with one excellent
picture, and layout cannot rescue a poor one.

- Look at every image at full size before designing around it.
- A set must match in light, angle, distance and background. If it does not, say
  so plainly and early: replacing it will improve the site more than layout can.
- Pictures must show what their label says.
- Commit to one visual world: all photographs, or all illustration.
- No photographs? Let colour, type or one well-drawn object lead, and label
  drawings as drawings. Do not leave a photo-led layout with the photo missing.
- Ask before spending the user's credits, and keep required photo credits.

## Step 3: Fix the rules

Decide these once, put them in tokens, and use nothing else.

**Type**
- One family, or two with clearly different jobs. Two weights are enough.
- Use the font at its natural width. Never stretch letters, and never animate
  their width. Build hierarchy with size and space.
- Main headline 56 to 84px on desktop and 32 to 48px on a phone, line height
  0.95 to 1.15. If type is the picture, go up to about 130px and 60px.
- Quiet pages: regular or light weight. Loud pages: bold is welcome. Body 16 to 18px.
- Scale with `clamp(rem, rem + vw, rem)`. Plain `vw` makes tablet text too small.
- Headlines run two to eight words. One per screen.
- A true, checkable number can be the largest thing on the page. Show its unit.

**Buttons**
- As wide as the label plus padding. 40 to 56px high.
- One radius for the whole site: a pill, about 12px, or about 3px. Never mix.
- One solid button for the main action. Others are glass, outlined or plain text.
- Over photos, glass works: about 30% grey with a strong background blur.
- At most two buttons side by side.

**Colour**
- Take the palette from the subject, not from this file. Two to four colours with
  clear jobs, plus neutrals.
- Keep one accent for actions and states, and never use it as a background.
- **One ground for the whole page.** Choose the background that makes the product
  look best and hold it from the header to the footer. Things are laid on it, like
  bread on one steel table.
- Leave the ground once at most, for one dramatic picture, then come back. If every
  section has its own colour, none of them is the page.

**First screen**
- One subject, one headline, one supporting line, one main action. A visitor should
  be able to say the goal of the page after a single look.
- Budget, not counting the header: about 35 words and 8 pieces of text. Past 12
  pieces it reads as a form. Count them; it always looks emptier to its maker.
- **Let the picture be the control.** Tapping a loaf chooses it, dragging the truck
  moves the hour. That gives people something to do without adding text.
- Price lists, quantities, forms and small print start on the second screen, one
  click from the main button. The exception is one field when that is why people
  come, such as a tracking number or a search.
- Say each fact once. If the picture, a label and a caption all say it, keep the best.

**Space and structure**
- Each screen makes one point: a picture, a headline, an action.
- Below the first screen, put facts beside the picture they describe.
- Separate things with space first, then a hairline, and a box last.
- 100 to 160px between sections on desktop, 64 to 112px on a phone.
- Vary the rhythm with scale, crop and position, not with background colour. Avoid
  a row of three identical icon cards.
- Text never crosses the subject of a photo. Move the crop, not just the text.

**Header**
- Few links, small type. Transparent over the hero, then solid or frosted.

## Step 4: Motion with a job

- Every movement explains something, answers an action, or is the idea itself.
  If removing it loses nothing, remove it.
- Small interface changes: 200 to 350ms, easing out.
- Content that appears on scroll: 100 to 400ms, never above 500ms, and once only.
  Slower fades get scrolled past. On a phone, prefer none.
- Only the opening of the hero, or the signature moment, may take longer.
- No bounce on a premium brand.
- One signature moment per page. Everything else stays quiet around it.
- The signature moment acts out the headline. "Karachi to Sost in 62 hours" is a
  truck driving north while the sky passes through three nights. One thing moves,
  along one path, and the text beside it stays still.
- An opening film needs a skip button, plays once per visit, never blocks a deep
  link, and gives way if the video stalls.
- Give every hero film a still picture and a dark colour behind it, so the
  headline reads before the film arrives. Real text must never wait for a loader.
- Animate `transform` and `opacity`. Pause what is off screen.
- Drawing in code (canvas, WebGL) must not freeze the page. Show the text and a
  still first, draw in small steps or a worker, and lower the detail before the
  speed. If drawing blocks for more than 200ms, save the result as an image.
- Honour `prefers-reduced-motion`. Anything that moves by itself for more than
  five seconds needs a pause button.
- Leave scrolling alone. If a scene must follow the scroll, keep it short, below
  the first screen, moving in the direction of the scroll, and free of reading.

## Step 5: Design the phone separately

- Choose a separate crop for the phone. Keep the subject in the upper part and
  the text below it.
- The menu fills the screen with four to six links at 24 to 36px and does not scroll.
- Contact actions in the menu stay small: one compact button and text links.
  Porsche and BMW both keep their phone menus this plain.
- Targets are at least 44px, or 24px with clear space around them.

## Step 6: Write the words

- Say what it is, then what you can do. Cut adjectives that fit any company.
- Use real numbers, names and prices. Never invent reviews, awards or statistics,
  and flag any placeholders you find.
- Button labels name the result: "Book a test drive", not "Submit".

## Step 7: Critique the screenshots

Take full-page screenshots at 390, 820, 1440 and 2560px. Look at them before
reading the code. For each screen ask:

1. Where does the eye land first? Is that the right thing?
2. What can be removed? Remove it, then ask again. Do this twice on the first screen.
3. Is anything stretched, squeezed, cropped badly or sitting on the subject?
4. Do any two things that should match differ slightly?
5. With the logo hidden, would you know whose site this is?
6. From across the room, is it striking or merely tidy? If tidy, make the subject
   bigger or better. Do not add things.
7. Zoomed out until the text is unreadable, is it one page or a stack of bands?

Score the four criteria out of 10, giving a reason for each. Fix the lowest
first. Judge strictly: 7.4 is already a typical Site of the Day, so a 9 needs a
reason a stranger would accept. Your own score is a guide, not a prediction, and
should be reported that way.

## Step 8: Prove it works

- [ ] No sideways scroll at 320, 390, 820, 1440 and 2560px
- [ ] Text contrast 4.5:1, or 3:1 for large text, including over photos
- [ ] Everything works by keyboard, focus is visible, Escape closes overlays
- [ ] For 75% of visits: main content within 2.5s (LCP), response to input within
      200ms (INP), layout shift 0.1 or less (CLS)
- [ ] Reduced motion, slow video and blocked video all leave a usable page
- [ ] Headings in order, alt text, page title, description and share image
- [ ] No console errors, and the production build passes
- [ ] Drawn or 3D scenes: page answers a click within a second of opening, on a
      machine without a strong graphics card
- [ ] Tested on a real phone and in Safari, or reported as untested

Developer juries also score semantics, animation, accessibility, performance,
responsive design and markup. Winners score highest on animation (middle score
8.6) and lowest on accessibility (7.0) and markup (7.2). Those two cost care
rather than talent, so they are the easiest points to win back.

## Stop signs

Each of these came from a real site or a real correction:

- Stretched or extra-wide lettering, and buttons far wider than their label
- Slow fades that hold back text the visitor is trying to read
- An intro that looks like a cartoon next to real photographs
- A scroll-progress line under the header
- A phone menu that scrolls, or whose contact buttons shout louder than its links
- Carousels with more than five slides, or that advance by themselves on a phone
- Location, cookie, chat, terms or survey boxes covering the first screen.
  Show one small box at a time
- A loader that shows nothing useful for many seconds
- White headline text on an empty pale banner while the film loads
- An order form, price list or second toolbar crowding the first screen
- A background that changes colour at every section

## Learn from, never copy

Take principles and proportions. Do not take logos, brand fonts, photographs,
wording or a recognisable layout. To study a new site, open it, choose the most
private cookie option, scroll the whole page on desktop and phone, and run
[scripts/measure.js](scripts/measure.js) in the browser console. If a site
refuses automated access, choose another one.
