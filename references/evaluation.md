# Evaluate a page

Separate observed defects, interpretations and untested claims. For each finding give
severity, URL or state, viewport, evidence, visitor impact, smallest fix and retest.
Lead with blocked tasks, inaccessible content or data loss. Then address repeated friction,
unclear identity and polish in order of reach and impact.

## Verification record

Mark each check passed, failed, untested or inapplicable with evidence.

- Review viewport and full-page captures, intermediate widths, zoom, short menus and overflow.
- Complete the main task by keyboard and pointer. Check focus, Escape and recovery.
- Check headings, text alternatives, title, description, share image and contrast over
  actual images (4.5:1 normal text, 3:1 large). Inspect disabled and active states.
- Test reduced motion, slow and blocked media, cold start and an ordinary GPU.
  Check interaction during startup and inspect long tasks. Report browser and device.
- For a [continuous story](animation.md#4-continuous-cinematic-stories), check
  every handoff both ways and replay twice. Report contact drift, focus or state
  resets and measured stalls separately from visual impressions.
- Run the production build and relevant tests. Review console and network failures.
- Report field p75 LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 only with visit data.
  Label lab observations separately. A screenshot cannot establish these metrics.

## Optional internal score

Use design (40%), usability (30%), creativity (20%) and content (10%).
Assess hierarchy and craft, task success, client-specific originality and credible proof,
respectively. Anchor 5 at adequate with visible friction, 7 at coherent with minor flaws,
9 at exceptional with concrete evidence across states. Give reasons and confidence.
Skip the total if any category lacks evidence. A blocker overrides the weighted score.
For comparative work use the [blind protocol](../tests/methodology.md).

| Level | Overall score |
|---|---|
| Honorable Mention | 6.5 or more (official) |
| Site of the Day | 7.26 to 7.79 across 40 recent winners |
| Site of the Year | 7.52 to 8.40 across 31, middle score 7.96 |

Judge strictly: 7.4 is already a typical Site of the Day. Design and creativity separate
the best, by about 0.7 points. Usability is where all 31 lost points against design.
Developer juries mark accessibility (middle 7.0) and markup (7.2) lowest, so those are
the easiest points to win back. Your score is a guide, never a prediction.
