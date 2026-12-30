# Choose and test type

Craft advice, not measured on sites. The firm rules in [SKILL.md](../SKILL.md) win.

Set the real client name, longest headline, price and a paragraph in candidate faces.
Compare letter shapes and density at actual size. A condensed display face can suggest
speed, tabular figures aid comparison, and a text serif can support long narratives.
Use the brand face where authorized. Confirm licensing and language coverage.

Start display leading near 0.95–1.15 and paragraph leading near 1.5. Adjust for accents,
descenders and script. Aim for roughly 45–75 characters in sustained reading. Check
ragged edges, isolated words, punctuation alignment and optical centering inside controls.
Use tabular numerals for shifting prices and align units consistently.

Try `font-size: clamp(2rem, 1rem + 4vw, 5rem)` for a fluid headline. Test breakpoints
between captures and at enlarged text sizes. Avoid forced line breaks that fail in translation.
Use the font at its natural width. Never stretch letters or animate their width.
Build hierarchy with size and space.

Load only required faces and weights. Match fallback metrics, test with fonts blocked,
then compare before and after loading for changes in line count and button width.
