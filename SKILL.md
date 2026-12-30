---
name: award-winning-site
description: Design, build, redesign, critique or audit marketing, portfolio and product websites. Use for Awwwards-inspired art direction, premium or distinctive web design, generic-looking pages, motion design and pre-launch reviews.
---

# Award-winning site v3

Borrow polish from established brands and distinctiveness from the subject.
A jury decides awards. Judge the work by what visitors can recognize and accomplish.

## 0. Choose the assignment

Infer the audience, primary task, success condition, existing identity, available assets
and constraints from the request and project. Ask only about consequential gaps.
Inspect existing routes, components, tokens, dependencies and test commands before editing.

| Request | Action and stopping point |
|---|---|
| Critique | Read only. Inspect rendered views first. Return prioritized findings and fixes. Skip implementation. |
| Audit | Read only. Reproduce relevant failures and report coverage, severity and uncertainty. |
| Design | Deliver the requested concept or mockup with composition, states and mobile behavior. |
| Build | Implement the chosen direction in the existing stack and verify the main journey. |
| Redesign | Capture a baseline first. Map existing behavior, preserve integrations and compare after. |
| Motion | Scope changes to the requested interaction. Read the motion guide and verify static fallbacks. |

For combined requests follow the explicit scope. A screenshot supports visual observations only.
Do not infer keyboard behavior, speed or hidden states from it.

## 1. Set priorities

**Requirements** — truthful content, working journeys, accessibility, responsive layout,
performance and the user's explicit constraints. Preserve required terms near decisions.
Never invent reviews, prices, statistics or awards. Identify placeholders and missing assets.
Respect licenses, attribution and costs. Ask before spending credits.

**Defaults** — the measurements below are starting points. Adjust them for real copy,
audience, available space and brand. Explain consequential departures through visible benefits.

**Creative choices** — composition, medium, contrast, background changes, type personality
and motion. Give each a job. Resolve conflicts in favor of comprehension and task completion.
[Evidence](references/evidence.md) distinguishes observations from personal preferences.
Consult [industry examples](references/industries.md) when unfamiliar with the visitor's task.

## 2. Establish a direction

For a new identity or substantial redesign, use [creative direction](references/creative-direction.md).
Develop five materially different directions internally. Compare their first screens and
phone adaptations. Choose one and summarize why it serves this visitor. For a fixed identity
or narrow change, work within the existing direction.

Describe the promise in plain language before arranging components. Write the actual headline,
action, decision facts and proof. Prefer specific verbs like “Book a test drive”.
If price, search or tracking is why people arrive, give it immediate prominence.

## 3. Compose with real assets

Read [art direction](references/art-direction.md) for asset selection and
[composition](references/composition.md) for layout. Inspect images at intended sizes.
Choose a focal point, reading path and next action for each key view.
A promotional opening can start with one subject, a short headline, one supporting line
and a primary action. Around 35 words or eight text elements is a prompt to check clutter,
never a deletion quota. Preserve decision-critical information.

Define tokens in the project's existing system. Start with:

- [Typography](references/typography.md) — one or two families with specific roles.
  Try 16–18px body, 56–84px desktop headings and 32–48px phone headings.
- Colour — derive roles from the subject. Start with a continuous ground. Change it
  to mark chapters or states when this improves orientation. Test every contrast pair.
- Controls — size to label plus padding, usually 40–56px tall. Use consistent shapes
  by role and a clear primary action. Full-width controls can help narrow layouts.
- Space — try 100–160px between spacious desktop chapters and 64–112px on phones.
  Tighten related content. Check whether grouping survives without borders or cards.

## 4. Make it work

Use [responsive design](references/responsive.md) and [interaction](references/interaction.md)
for implementation. Keep the primary journey usable with slow or unavailable rich media.
For reveals, openings, scene changes or 3D, read [animation](references/animation.md).
Start static. Keep native scrolling. Provide reduced motion and a pause for prolonged
automatic movement. Make introductions skippable and bypass them on deep links.

## 5. Inspect and iterate

Follow [evaluation](references/evaluation.md). Review viewport and full-page captures
at 390, 820, 1440 and 2560px plus a 320px stress check. Inspect open menus and task states.
Use the [browser audit](scripts/audit.cjs) when available, or equivalent project tools.

- Where does the eye land? Can the visitor identify the offer and next action?
- With the logo hidden, what identifies this client? Would a competitor fit unchanged?
- At thumbnail size, is there a coherent rhythm? At full size, check crops, alignment,
  line breaks, stretched assets and inconsistent controls.
- Try removing low-value elements. Restore anything whose absence harms understanding.

Fix blockers first, then the highest-impact issues within scope. Recheck changed views
and the primary task. Report the result, evidence, remaining risks and untested conditions.
Never present an internal rating as a jury prediction.

Study principles and proportions. Avoid copying another site's assets, wording or
recognizable layout. For permitted reference research, [measure.js](scripts/measure.js)
summarizes styles in the browser console. Respect access restrictions.
