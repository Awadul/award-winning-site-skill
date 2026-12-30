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

Not proven. In a small test on 30 December 2026, pages built without the skill scored
slightly higher than pages built with it (8.09 against 7.88), because its rules made
everything too quiet. Its owner also found that the second version crowded the first
screen and kept changing the background. Those rules have since been changed, and the
change has not been tested independently. Details are in
[references/evidence.md](references/evidence.md).

## Files

| File | What it holds |
|---|---|
| [SKILL.md](SKILL.md) | The instructions Claude follows |
| [references/evidence.md](references/evidence.md) | Measurements, findings, limits and sources |
| [references/industries.md](references/industries.md) | Examples for finance, industry, software, retail and small companies |
| [references/animation.md](references/animation.md) | Animation branch: jobs, timings, limits. Opened only when a page needs it |
| [examples/](examples/) | Four small working demos: opening, text reveal, scroll scene, response |
| [data/animation-measurements.csv](data/animation-measurements.csv) | What was recorded on 24 award sites |
| [data/awwwards-scores.csv](data/awwwards-scores.csv) | All 71 score sheets |
| [data/awwwards-tags.csv](data/awwwards-tags.csv) | Technique tags and outcome for 300 entries |
| [tests/](tests/2026-12-30-scores.csv) | Scores from testing the skill |
| [scripts/measure.js](scripts/measure.js) | Paste into a browser console to measure any site |

Not affiliated with Awwwards or any brand named here. The skill teaches
principles and asks Claude never to copy logos, fonts, photographs or layouts.
