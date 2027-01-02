# award-winning-site-skill

A Claude Code skill for designing, redesigning and critiquing websites to the
standard Awwwards juries score.

It is built on evidence: pages measured on Porsche, BMW, Rolex, Casio and 22
Fortune 500 sites, the score sheets of 71 Awwwards winners, the techniques of 300
winning and non-winning entries, and published usability research. It cannot promise an award, because a jury decides that.

## Install

For all your projects:

```
git clone https://github.com/Awadul/award-winning-site-skill.git ~/.claude/skills/award-winning-site
```

For one project, clone it into that project's `.claude/skills/award-winning-site`
folder instead. Then start a new session.

## Use

Type `/award-winning-site`, or ask in your own words:

- "Design an award-level landing page for my bakery"
- "Critique this page against the award-winning-site skill"

## What the scores show

| | Site of the Year (31) | Site of the Day (40) |
|---|---|---|
| Overall | 7.96 | 7.40 |
| Design | 8.10 | 7.39 |
| Usability | 7.50 | 7.25 |
| Creativity | 8.31 | 7.60 |
| Content | 8.10 | 7.44 |

Middle scores, read on 28 December 2026. Design and creativity separate the best
from the rest. Usability is where even the best lose points.

## Does it work?

Not proven. On 30 December 2026, pages built without the skill scored slightly higher
than pages built with an earlier version (8.09 against 7.88). A second test found that the
animation guide improved movement, but it did not pass the target set beforehand.

This version keeps the rules that came from real corrections, moves the detail into
files that open only when needed, and adds separate jobs for building, critique and audit.
In a small test on 31 December 2026 its two bakery pages scored higher than the four
earlier ones on average (8.42 against 8.27), judged by one person who knew which were new.
A larger [comparison](tests/methodology.md) with a
[review sheet](tests/evaluation-rubric.md) is planned. Results so far are in
[references/evidence.md](references/evidence.md).

## Check a page

Needs Node 22 or later and Edge, Chrome or Chromium. Nothing to install.

```
node scripts/audit.cjs page.html new-folder
node scripts/audit.cjs page.html new-folder ".open-button" ".close-button"
```

It saves pictures at six sizes, with and without reduced motion, and a `report.json`
listing sideways scroll, script errors, failed downloads, slow first paint, hidden main headings and
movement that ignores reduced motion. The two selectors also test a panel by keyboard:
Enter opens it, Escape closes it, focus returns. Only use them on something harmless.
It does not replace looking at the pictures, a real phone, or a full accessibility check.

`node tests/check.cjs` checks local file links and synthetic layout failures.

## Check a continuous camera shot

Open [Moonfall](examples/continuous.html) locally. Scroll down to the water,
reverse through contact, then use Begin again. The [animation guide](references/animation.md#4-continuous-cinematic-stories)
explains how to apply the technique to a different subject.

Run `node tests/continuity.cjs` to exercise this example with the same browser
requirements as the audit. It checks rendered positions, unequal chapter spans,
direct entry, reverse travel, contact, copy clearance and repeated keyboard replay.
It also checks reduced motion and script-free navigation. The tests use browser
emulation. They do not measure displayed frame rates or certify another site.

## Files

| File | What it holds |
|---|---|
| [SKILL.md](SKILL.md) | The instructions Claude follows |
| [references/evidence.md](references/evidence.md) | Measurements, findings, limits and sources |
| [references/industries.md](references/industries.md) | Examples for finance, industry, software, retail and small companies |
| [creative-direction](references/creative-direction.md), [art-direction](references/art-direction.md), [composition](references/composition.md), [typography](references/typography.md) | Craft advice for the look |
| [interaction](references/interaction.md), [responsive](references/responsive.md) | Forms, states, focus and phones |
| [references/evaluation.md](references/evaluation.md) | How to check and score a page |
| [references/animation.md](references/animation.md) | Animation branch: jobs, timings, limits. Opened only when a page needs it |
| [examples/](examples/) | Five demos covering opening, text, an isolated reveal, a connected story and interaction |
| [data/animation-measurements.csv](data/animation-measurements.csv) | What was recorded on 24 award sites |
| [data/awwwards-scores.csv](data/awwwards-scores.csv) | All 71 score sheets |
| [data/awwwards-tags.csv](data/awwwards-tags.csv) | Technique tags and outcome for 300 entries |
| [tests/](tests/2026-12-30-scores.csv) | Scores from testing the skill |
| [scripts/audit.cjs](scripts/audit.cjs) | Checks a page in a real browser |
| [tests/continuity.cjs](tests/continuity.cjs) | Checks the three-chapter example in a browser |
| [scripts/measure.js](scripts/measure.js) | Paste into a browser console to measure any site |

Not affiliated with Awwwards or any brand named here. The skill teaches
principles and asks Claude never to copy logos, fonts, photographs or layouts.
