---
"@steward-apps/tokens": minor
---

Make dark mode work with product themes. Before, a product's light colors stayed on in dark mode. Now every app shares the navy dark surfaces and keeps its own sidebar, and CRM, Display, Table and VBS have a brighter accent for dark mode. **Apps that already offer dark mode with a product theme will look different.**

Make the status colors readable:

- Success in light mode is `#15803D`. White text on it now passes 4.5 to 1.
- Danger in dark mode is `#F87171` with dark text on it. It passes as text and as a button.

Steward Navy is `#0D1B2E` everywhere, as the brand guide says. `color.brand.navy` was `#1B2A41`.
