# Screenshots

The root `README.md` references these files by **absolute** raw-GitHub URL:

```
https://raw.githubusercontent.com/anthonybench/sleepy-countdown/main/docs/assets/<file>
```

Absolute rather than relative because npmjs.com renders the README on its own domain —
relative image paths break there. The trade-off: an image only appears on the npm page
once the file is committed and pushed to `main`.

## What to capture

Run `npm run demo` and screenshot from the live examples app. Use the **default dark
palette** (Catppuccin Mocha) on a transparent or `#1e1e2e` background, capture at 2×
(Retina), and crop tight to the card with a few pixels of breathing room.

| File | Contents | Suggested width |
| --- | --- | --- |
| `variants.png` | All three types side by side — the hero image at the top of the README. Give them the same `title`/`description` and `resolution="second"` so the comparison is apples-to-apples. | ~1640px @2× (renders at 820) |
| `modern.png` | One `type="modern"` card, `resolution="second"` | ~520px @2× (renders at 260) |
| `classic.png` | One `type="classic"` card, `resolution="second"` | ~520px @2× (renders at 260) |
| `minimal.png` | One `type="minimal"` card, `resolution="second"` | ~520px @2× (renders at 260) |

The three single-type shots sit in one row, so keep their heights equal or the row will
look uneven — same `resolution`, same title/description length.

## Optional

| File | Contents |
| --- | --- |
| `themed.png` | The same card under a custom palette (e.g. the Catppuccin Latte override from the README's theming section), to show the CSS-variable API off |

Drop the PNGs in here, commit, push — the README lights up with no edits needed.
