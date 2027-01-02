# Recompose for the available space

Craft advice, not measured on sites. The firm rules in [SKILL.md](../SKILL.md) win.

Map each desktop region to its narrow-screen job. Keep meaning and DOM order intact.
Choose the breakpoint where real content collides. Test either side of it.
Check 320px width, short landscape, tablet, wide desktop, zoom and longer translations.

- Use a separate art-directed source when a wide crop loses the subject. Stack text if
  the image has no safe copy space. Preserve critical product features.
- Fit short menus in one view. For long lists or zoom, allow the links to scroll
  inside the open menu without moving the underlying story. Keep Close visible.
  Check it at 320×568 and 740×360. Keep close available, account for safe areas and restore focus and page position.
- Buttons stay as wide as their label plus padding, even at 320px.
- Prefer 44px targets. Check smaller targets for at least 24px or sufficient separation.
  Provide visible equivalents for hover, drag and precise pointer interactions.
- Test virtual keyboard obstruction and sticky bars over form errors. Allow wrapping.
  Localize intentional table scrolling to a labelled region. Never hide page overflow
  to conceal a layout bug.

Check a real phone and Safari when available. Identify emulation and untested devices.
