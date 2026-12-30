# Evidence

Observed on 28 and 30 December 2026 in a 1440x900 desktop window. Phone views, where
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

### Fifteen more, 30 December 2026

All 15 are on the current Fortune 500 list. What each one shows is in
[industries.md](industries.md). Main headline sizes, where one could be measured:

| Site | Desktop | Phone | Button height |
|---|---|---|---|
| Visa | 58px, weight 600 | 36px | 48px pill |
| JPMorganChase | 72px, 300 | 40px | 44px pill |
| Goldman Sachs | 80px, 300 | 36px | 32px, square |
| BlackRock | 61px, 700 | 45px | not measured |
| Boeing | 68px, 300 | 36px | 50px pill |
| GE Aerospace | 84px, 400 | 48px | 40px pill |
| Lockheed Martin | 70px, 400 | 40px | 55px, square |
| Caterpillar | 40px, 300 | not measured | 40px, 4px radius |
| Union Pacific | 82px, 300 | 38px | 50px, 6px radius |
| IBM quantum page | 67px, 300 | not measured | not measured |
| Oracle | 40px, 300 | 32px | 44px, 4px radius |
| Walmart | 32px, 700 | not measured | not measured |
| Netflix | 56px, 700 | 32px | 48px, 4px radius |

- Middle size: 67px on desktop (13 sites), 37px on a phone (10 sites).
- Nine of the 13 use weight 400 or lighter.
- The headline range in the skill leaves out Walmart, Oracle and Caterpillar, where
  search or product links lead instead of a headline.
- A task on the first screen: Visa, Caterpillar, Walmart, Netflix, Oracle and Union
  Pacific.
- Real numbers set very large: GE's "134,300" at 198px, Union Pacific's "6 Mexico
  Gateways" at 72px, and IBM's headline.
- Boxes covering much of a page: BlackRock's terms, Oracle's country and chat boxes
  on a phone, and the cookie panel of one award winner, Ethiack, on a phone.
- Banner still empty when captured: American Express, GE Aerospace, Lockheed Martin
  and Union Pacific. GE's white headline sat on pale grey.
- Visa, JPMorganChase and Caterpillar stretch some phone buttons to full width. The
  skill still prefers compact ones, by design choice.

**Limits.** Pages were captured about 10 seconds after opening, by an automated
browser with several sites open at once, so slow banners may be faster for real
visitors. Boeing's page did not finish loading. IBM's home page arrived without its
styling, so only its quantum page counts. American Express and Disney are missing
from the table because their main headline did not load or is a picture. Salesforce,
John Deere, Cummins and Honeywell refused or did not load.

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

**Limits.** This shows what winners have in common, not what made them win. Awwwards
publishes jury scores only for winners, so there are no losing scores to compare.
The two groups come from
different years, so scoring habits may have shifted. The five Site of the Year
winners from 2024 and 2025 show the same pattern, though: design 8.05, usability
7.46, creativity 8.23, content 7.91.

## Winners against entries that won nothing

Awwwards tags every entry with its techniques. Compared on 30 December 2026, using
the tags in [../data/awwwards-tags.csv](../data/awwwards-tags.csv):

| Tag | Site of the Day (62) | Honorable Mention only (52) | No award (186) |
|---|---|---|---|
| 3D or WebGL, any tag | 65% | 56% | 46% |
| GSAP | 50% | 50% | 33% |
| Animation | 53% | 73% | 61% |
| Storytelling | 35% | 27% | 31% |
| Microinteractions | 21% | 19% | 21% |
| Typography | 27% | 25% | 33% |
| Transitions | 13% | 17% | 26% |

**Lesson.** Having animation, storytelling or small effects does not set winners
apart, because nearly everyone has them. 3D leans towards winners but is no ticket.

**Limits.** Entrants choose their own tags. The no-award group was listed between 13
and 22 December, so a few may still win later. About 35 tags were compared, and with
that many, one or two gaps this size can appear by chance. A tag also says nothing
about how well something was done.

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
- **Twelve more, 30 December 2026.** Casa Momo, Pangram Pangram, Polpharma Biologics,
  Premotio and Fitosauna are described in [industries.md](industries.md). Loopsii
  opens on its logo in a drawn box, then builds the page from the same flat shapes.
  Autopilot turns a steering wheel while loading, then draws an earnings curve
  through a mountain view. Mana sets its drinks can among illustrations. Vonder pairs
  a light serif with film of its glasses. Ethiack was seen only on a phone.
- **Shared by those twelve**: 10 use a canvas and 8 load a smooth-scrolling library.
  Desktop pages run from about 8,000 to 50,000px, leaving out KPR, which never opened. Casa Momo and Pangram Pangram use no canvas.
- **Loading**: KPR and La boîte à slides never got past their loaders, even after 20
  seconds. Autopilot was still loading then too, but opened later. The test browser
  was busy, so a real visitor may wait less.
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

## Does the skill help? Test of 30 December 2026

Nine separate helpers built one page each: three invented clients (a bakery, a
freight company, an invoice app), each built with no skill, the first version, and
the version with this file's 30 December research. No photographs were supplied.
Scores are in [../tests/2026-12-30-scores.csv](../tests/2026-12-30-scores.csv).

| | Design | Usability | Creativity | Content | Overall |
|---|---|---|---|---|---|
| No skill | 8.20 | 7.73 | 8.40 | 8.07 | **8.09** |
| First version | 7.93 | 7.60 | 8.00 | 7.60 | 7.81 |
| Second version | 7.77 | 7.93 | 7.97 | 7.97 | 7.88 |

- **The skill lost.** It helped usability slightly and cost design and creativity.
- **Why:** its colour, weight and size rules came from luxury brands. Most pages that
  followed them came out pale or dark with one small accent. The pages without it used
  yellow, orange, green and painted-truck colours, and larger type.
- **The best page with the skill** was the bakery on a full blue ground, which went
  against the rule that the accent does not fill sections.
- **Every helper given the same brief found nearly the same idea.** All three invoice
  pages used tally marks. The first idea is the common one.
- **Speed:** two pages froze while drawing, one for over 14 seconds with no skill and
  one for 4 seconds with the first version.

### What the owner of this skill saw

The owner then compared the same pages and preferred the **first version** on two
points the scores above had missed: a first screen free of extra text, and one
background held across the page. The counts agree. They leave out the header, at
1440 by 900.

| Page | Pieces of text, first screen | Background changes |
|---|---|---|
| Bakery, first version | 7 | 2 |
| Bakery, second version | 23 | 4 |
| Freight, first version | 8 | 4 |
| Freight, second version | 19 | 5 |

The likely causes are two rules. "Put the task on the first screen" was added in the
second version, borrowed from large companies whose visitors arrive to do a known
job. "Vary the rhythm: dark, light" was in both versions, and only the first bakery
page resisted it. A first-screen budget and one ground have replaced them.
The first freight page was praised for its first screen, not for its backgrounds.

The rules on volume, colour, first screen, five ideas and drawing speed were changed
after this test. **They have not been tested with separate helpers.** The limits of
8 pieces of text and one ground rest on these four pages and one person's judgement.

**Limits.** One page per case and one judge, the same assistant that wrote the skill,
who knew which three pages had no skill. Gaps this small can be chance. The clearest
finding is what the pages had in common, not the second decimal.

## Does the animation guide help? Test of 30 December 2026

Eight builders worked separately on the bakery and freight briefs, each asked for
"movement that makes the page memorable". Four had the skill with
[animation.md](animation.md), four had it without. Labels were shuffled, and the pages
were scored before the key was opened. All four with the guide opened it and its demos.
Scores are in [../tests/2026-12-30-animation-scores.csv](../tests/2026-12-30-animation-scores.csv).

| Brief | Overall without | Overall with | Motion without | Motion with |
|---|---|---|---|---|
| Bakery | 8.30 | 8.24 | 8.25 | 8.35 |
| Freight | 8.16 | 8.29 | 8.10 | 8.70 |

- **Result.** The rule set beforehand was: better motion and no lower overall score, in
  both briefs. Motion passed. The bakery's overall score missed by 0.06, so the test
  was not passed. Gaps this small could be chance.
- **What the guide changed.** All four pages with it carry one object through the page,
  though one bakery page without it does too.
  Both freight pages turned the truck into a scroll journey past the depots. Without
  it, both freight journeys stayed in the first screen.
- **What it missed.** Both bakery pages with the guide draw their loaf in WebGL and stay
  blank at first: 5.7 to 7.3 seconds for one, 1.8 to 5.0 for the other. The scores were
  given before this was known and were left alone. The guide now has a rule for it.
- **Limits.** One judge, who also wrote the guide. Two pages per group. SKILL.md itself
  uses a Karachi to Sost truck as an example, so every freight page had that hint. The
  guide's new rules have not been tested.

## Does the combined skill help? Test of 31 December 2026

Two new builders each made the bakery page with this version. The brief and tools were the
same as for the four bakery pages above. The target was set before building: match the
best earlier pair overall, beat the best pair on motion, paint within 2 seconds on a first
visit, and pass the audit. Scores are in
[../tests/2026-12-31-combined-scores.csv](../tests/2026-12-31-combined-scores.csv).

| Bakery pair | Overall | Motion | First paint, first visit |
|---|---|---|---|
| Without the animation guide | 8.30 | 8.25 | 0.4 to 2.2s |
| With the animation guide | 8.24 | 8.35 | 1.8 to 7.3s |
| Combined skill | 8.42 | 8.65 | 0.5 to 2.5s |

- **Result.** Scores and audit passed. First paint passed in every run of one page and in
  five of six runs of the other, whose slowest was 2.5 seconds.
- **What changed.** Both pages hold one ground, carry the loaf through the page, and show
  their text before the bread is drawn. The blank first visit is gone.
- **What went wrong.** One page counts down "27 loaves left of sixty" as you scroll. That
  could be read as live stock, so the truth rule now covers it.
- **Limits.** One judge, who wrote part of the skill and knew which pages were new. Two
  pages, one brief. The freight brief was not repeated, and neither page was tried on a
  real phone or in Safari.

## Rules without a site behind them

Loading and response targets are Core Web Vitals. Contrast, the 24px minimum
target (level AA) and the five-second pause rule (level A) are WCAG 2.2. The 44px
target is a more comfortable size than WCAG's minimum. Section spacing and the
stop signs about intros, progress lines and phone menus come from building and
correcting the AutoDrive site. The guides on creative direction, art direction,
composition, typography, interaction and responsive design are craft advice added on
31 December 2026. No site was measured for them.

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
- https://fortune.com/ranking/fortune500/
- https://www.awwwards.com/websites/nominees/ and
  https://www.awwwards.com/websites/honorable/
- https://usa.visa.com/, https://www.jpmorganchase.com/, https://www.goldmansachs.com/,
  https://www.blackrock.com/corporate and https://www.americanexpress.com/us/
- https://www.cat.com/en_US.html, https://www.up.com/, https://www.geaerospace.com/,
  https://www.lockheedmartin.com/ and https://www.boeing.com/
- https://www.oracle.com/, https://www.ibm.com/quantum, https://www.netflix.com/,
  https://www.disney.com/ and https://www.walmart.com/
- https://www.casamomo.at/, https://pangrampangram.com/,
  https://www.polpharmabiologics.com/, https://premotio.com/, https://fitosauna.com/,
  https://loopsii.com/, https://launch.joinautopilot.com/, https://en.manayerbamate.com/,
  https://www.vonder.ai/, https://ethiack.com/, https://kprverse.com/ and
  https://laboiteaslides.fr/
- https://www.airbnb.com/, https://www.microsoft.com/en-us and https://www.starbucks.com/
