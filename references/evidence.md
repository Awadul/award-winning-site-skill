# Evidence

Observed on 28 December 2026 in a 1440x900 desktop window. Phone views, where
noted, were 390x844. Sites change, so measure again before relying on a number.
"Observed" is what was on the page. "Lesson" is a judgement drawn from it.

## Brand sites

| Site | Observed | Lesson |
|---|---|---|
| **Porsche** | Full-screen film with a two-word headline and one button. Large heading 72.5px, weight 400. Buttons 56px high, 12px radius, 30% grey glass with 32px blur, about 150px wide on desktop. Cards are photos with a name and small arrow. Phone menu: six plain links and "Account". | Regular weight looks confident at a large size. Controls can nearly disappear. |
| **BMW** | Photo bands with text on the empty side. Headings 28 to 48px, weight 300 or 500. Buttons 52px high, 3px radius: one solid blue, one outlined. Phone menu: six light links with hairlines. | One solid and one outlined button is enough. Choose photos with room for text. |
| **Rolex** | Extreme close-up of a dial. Small label, 78.6px bold headline with 0.95 line height, one 178x44 glass pill at 30% grey. About 200 visible words on the home page, footer included. Footer has "Reduce motion" and "Contrast" switches. | Get closer to the subject and say less. Accessibility can be a visible feature. |
| **Casio / G-SHOCK** | Hero places "Toughness," and "refined." on either side of one watch. Campaign page sets EB Garamond headings against DIN product text, with wide empty margins. The catalogue is dense with filters (504 items). The range carousel has 11 slides. | A second typeface can mark story from shop. Let words and product share the composition. Avoid the 11-slide carousel. |

## Fortune 500 sites

| Site | Observed | Lesson |
|---|---|---|
| **Apple** | One product per band: name, one line, two pill buttons. Headings 40px, weight 600, 1.1 line height. Interface transitions 0.32s, `cubic-bezier(0.4, 0, 0.6, 1)`. The iPhone 18 Pro page is about 34,000px tall with 19 sticky elements and 14 videos, a small sticky bar with Buy, and pause buttons on moving parts. | A very long page works when each screen makes one point and the main action stays in reach. |
| **Nike** | Two photos form one hero. A 76px condensed headline appears only for campaigns; everything else is 12 to 24px, mostly weight 500. Tiles repeat one pattern: label, title, pill. | Save the loud typeface for one place. Repeat one tile pattern. |
| **NVIDIA** | Text left, image right. 50px bold heading. Green 39px buttons, 4px radius. Hero tabs show titles and progress in place of dots. | For busy content, name the slides. The accent works because it marks only actions. |
| **Cadillac (GM)** | Strong photography, but wide capital lettering, outlined buttons up to 443px wide and a location bar and survey over the first screen. | A warning: stretched type, stretched buttons and pop-ups weaken excellent photos. |

Three more were seen only on their first screen:

| Site | Observed | Lesson |
|---|---|---|
| **Airbnb** | Search bar, category icons, then rows of homes. No hero. | When people arrive to find something, the tool is the hero. |
| **Microsoft** | Large greeting and a question box, under a cookie bar, an offer bar and a sale strip. | Every added strip pushes the real page down. |
| **Starbucks** | Half photo, half flat colour, with short copy and one small outlined button. | A split band is simple, and it keeps text off the picture. |

Not every brand follows every rule. Porsche's phone hero uses a full-width
button, for example. The skill picks the quieter option where brands disagree.

Tesla was tried and refused automated access, so nothing here is based on it.

## Award winners: the numbers

Every score is in [../data/awwwards-scores.csv](../data/awwwards-scores.csv),
read from each site's public Awwwards page on 28 December 2026. It covers all 31
sites on the Site of the Year page (Site of the Day dates from 2017 to 2025) and
the 40 most recent Site of the Day winners (19 November to 28 December 2026).
Values below are medians.

| Criterion | Weight | Site of the Year (31) | Site of the Day (40) | Gap | Share of the overall gap |
|---|---|---|---|---|---|
| Design | 40% | 8.10 | 7.39 | 0.71 | about 50% |
| Usability | 30% | 7.50 | 7.25 | 0.25 | about 13% |
| Creativity | 20% | 8.31 | 7.60 | 0.71 | about 25% |
| Content | 10% | 8.10 | 7.44 | 0.66 | about 12% |
| **Overall** | | **7.96** | **7.40** | **0.56** | |

- Ranges: Site of the Year 7.52 to 8.40, Site of the Day 7.26 to 7.79.
- 13 of the 31 reached 8.0. None of the 40 did. Some blogs say Site of the Day
  needs 8.0 or more; these pages do not support that.
- Usability was lower than design for 31 of 31 and for 32 of 40.
- Usability was the lowest of the four for 28 of 31.
- Creativity was the highest of the four, or tied, for 16 of 31 and 27 of 40.
- Applying the 40/30/20/10 weights reproduces every overall score to within 0.01.

Developer jury medians (29 and 39 sites have these scores):

| Group | Overall | Semantics | Animation | Accessibility | Performance | Responsive | Markup |
|---|---|---|---|---|---|---|---|
| Site of the Year | 7.66 | 7.60 | 8.60 | 7.00 | 7.40 | 8.00 | 7.20 |
| Site of the Day | 7.46 | 7.40 | 8.00 | 7.00 | 7.60 | 7.60 | 7.20 |

Awwwards' own tags on the 31: 19 list 3D, 19 list WebGL or a WebGL library, and
25 list at least one of those. 17 list Animation, 11 Storytelling, 7 E-Commerce.

**Limits.** This shows what winners have in common, not what made them win. There
is no group of losing entries to compare against. The two groups come from
different years, so scoring habits may have shifted. The five Site of the Year
winners from 2024 and 2025 show the same pattern, though: design 8.05, usability
7.46, creativity 8.23, content 7.91.

## Award winners: seen live

- **Lando Norris**: a portrait showing through a clear helmet, contour lines as the
  background, a serif paired with a heavy sans, and lime used for the store button
  and helmet.
- **Don't Board Me**: a dog-care service. A desktop visitor is asked to bounce a
  ball to enter. One hand-drawn dog fills the screen behind heavy condensed
  capitals in red, pink and cream. Not tagged 3D or WebGL. A narrower window
  went straight to the page.
- **Messenger**: a tiny illustrated planet with one small button to start.
- **Lusion**: a plain one-sentence headline above a single 3D scene, with only a
  menu button and "Scroll to explore" around it.
- **Not seen working**: Igloo Inc stayed on its loader for about 13 seconds in the
  test browser, which may be that browser's fault. Opal Tadpole's winning page has
  been replaced. Both are known here only from their Awwwards pages.

The page credits studios and individual designers. Several winners were made
*for* large companies, such as Netflix, Citrix and Pioneer, but as single
campaign sites. None of the brand home pages in this file was seen on it.

## User research

| Finding | Source | Strength |
|---|---|---|
| People form a view of a page's beauty in 17 to 50ms, and prefer simple, familiar pages. High complexity hurts even a familiar design. | Google Research, 2012 | Controlled study: 119 screenshots shown for set times |
| Fades on scroll should take 100 to 400ms. Over 500ms feels slow, and people scroll past. Play them once. Avoid them on phones. | Nielsen Norman Group, 2023 | Usability tests; number of people not stated |
| Taking over scrolling disorients most people, and is worst when long, sideways or combined with reading. Short scenes that reveal something useful are tolerated. | Nielsen Norman Group, 2023 | Usability tests; number of people not stated |
| Keep carousels to five frames or fewer. Do not advance them automatically on a phone. | Nielsen Norman Group, reviewed 2026 | Expert guidance |

The award scores and the user research pull in different directions. Juries reward
animation, while usability tests warn against slow or controlling motion. The
skill settles it this way: one signature moment, and quick or no motion elsewhere.

## How judging works

From Awwwards' evaluation page: at least 18 jurors score each site, the 3 scores
furthest from the average are dropped, and voting lasts 5 days. An Honorable
Mention needs 6.5. Site of the Day winners go to a developer jury, and a score
above 7 earns the Developer Award. No fixed Site of the Day score is published.

## Rules without a site behind them

Loading and response targets are Core Web Vitals. Contrast, the 24px minimum
target (level AA) and the five-second pause rule (level A) are WCAG 2.2. The 44px
target is a more comfortable size than WCAG's minimum. Section spacing and the
stop signs about intros, progress lines and phone menus come from building and
correcting the AutoDrive site.

## Sources

- https://www.awwwards.com/about-evaluation/
- https://www.awwwards.com/websites/sites_of_the_year/
- https://www.awwwards.com/websites/sites_of_the_day/
- Each site's score page: `https://www.awwwards.com/sites/<site>`, using the names
  in the data file
- https://landonorris.com/, https://dontboardme.com/, https://messenger.abeto.co/
  and https://lusion.co/
- https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/
- https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
- https://www.nngroup.com/articles/scroll-fading-101/
- https://www.nngroup.com/articles/scrolljacking-101/
- https://www.nngroup.com/articles/designing-effective-carousels/
- https://web.dev/articles/vitals
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- https://www.porsche.com/international/
- https://www.bmw.de/de/home.html
- https://www.rolex.com/
- https://www.casio.com/intl/watches/gshock/
- https://gshock.casio.com/de/products/collection/classic/2500/
- https://www.apple.com/ and https://www.apple.com/iphone-18-pro/
- https://www.nike.com/
- https://www.nvidia.com/en-us/
- https://www.cadillac.com/
- https://www.airbnb.com/, https://www.microsoft.com/en-us and https://www.starbucks.com/
