# Knick icons

345 original glass icons, drawn on a 24 × 24 grid, each with three optional animated glow variants. The MIT license covers the SVG artwork and code. The standalone SVGs include the license notice.

The four indeterminate loading indicators are `Loading` (a tapered sweep), `LoadingDots`, `LoadingSpokes` and `LoadingPulse`. Their standalone SVGs and React components animate when motion is enabled. For a fixed frame in an image, use the matching SVG from `knick-icons/still/*.svg`, such as `knick-icons/still/loading-pulse.svg`.

## Ember

[Browse and adjust Ember](https://knick-icons.vercel.app/ember) or use the 300 standalone SVGs in [ember/](ember/). The optional second tone follows individual shapes. Set the ink and bloom colors, lighten the ink, and adjust bloom strength before copying an SVG or downloading the set. Each file includes its MIT notice.

## Browse and download

Browse the [live gallery](https://christianvirgiltorres.github.io/knick-icons/), or open `index.html` from this repository in a browser. Search by name or use, select an icon and choose **Download SVG**. You can also copy any file from `icons/` directly into your project.

```html
<button aria-label="Archive message">
  <img src="/icons/archive.svg" width="24" height="24" alt="">
</button>
```

## React

The local package is called `knick-icons`. To install this prerelease, run `npm pack` in this repository, then run the following in your React app using the path to the generated archive.

```sh
npm install /path/to/knick-icons-0.3.0.tgz
```

```tsx
import { Archive, ShieldCheck } from "knick-icons";

export function Toolbar() {
  return (
    <>
      <button aria-label="Archive message"><Archive size={20} /></button>
      <ShieldCheck size={24} title="Verified account" />
    </>
  );
}
```

The ES module exports one component per icon, with TypeScript declarations. Components support React 18 and 19 and render inline SVG. Set `size` for both dimensions, or override `width` and `height` individually. Icons are decorative by default. Give a meaningful standalone icon a `title` or `aria-label`. The component generates per-instance identifiers for masks and gradients.

## Glow variants

Every icon also comes in three generated, animated glow variants:

- **outer**: a soft halo just outside the silhouette, with a light that glides around it every 6 seconds
- **inner**: radiance breathing inside the frosted glass every 3.6 seconds
- **both**: outer and inner together

Each variant has a file for dark surfaces and one for light surfaces (an image cannot see the page behind it, so
you pick), plus a still frame for visitors who prefer reduced motion. That is 12 files per icon, 4,140 in total, in
`glow/<variant>/<icon>[.light][.still].svg`, for example `glow/outer/heart.svg` or `glow/inner/heart.light.still.svg`.
The glow files are drawn on a 32 × 32 box so the halo never clips; every file keeps the MIT notice.

### Use them in React

Serve the package's `glow/` folder from your app, for example by copying it to `public/icons-glow`:

```sh
cp -R node_modules/knick-icons/glow public/icons-glow
```

```tsx
import { GlowIcon, OuterGlow } from "knick-icons/glow";

<GlowIcon name="heart" variant="outer" />                  // dark surface, 24px
<GlowIcon name="search" variant="inner" size={48} />
<OuterGlow name="heart" surface="light" />                  // light-surface file
<GlowIcon name="heart" variant="both" base="https://cdn.example.com/knick-glow" />
```

`GlowIcon` renders a `<picture>` whose `<source media="(prefers-reduced-motion: reduce)">` points at the still frame,
because browsers do not apply the page's reduced-motion setting inside an SVG `<img>`. `size` is the icon size; the
glow is drawn around it without changing layout. `base` is the URL of the folder you serve (default `/icons-glow`).
`OuterGlow`, `InnerGlow` and `BothGlow` fix the variant, and `glowSrc(name, variant, { surface, still, base })` returns
a file URL. `name` is typed as the union of all icon names. The same exports are available from `knick-icons`.

Guidance from testing: use a moving glow for one focal icon (a hovered item, an empty state), not a whole toolbar,
because each one repaints its image every frame. Below 32px the glow is hard to see. Inner and both look smoky on
light surfaces; outer is the one for light backgrounds.

### Plain files

```html
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="/icons-glow/outer/heart.still.svg">
  <img src="/icons-glow/outer/heart.svg" width="32" height="32" alt="">
</picture>
```

The files are also exported as `knick-icons/glow/*`, for example `import heart from "knick-icons/glow/outer/heart.svg"`
in bundlers that import SVGs as URLs. Nothing from `glow/` is bundled unless you import or serve it.

## Maintaining the collection

Use Python 3.9+ and Node.js with npm to rebuild. The SVGs in `icons/` are the source of truth. Add a standalone drawing with its MIT metadata and kebab-case filename, then add its search terms to `keywords.json`. Run `npm run build` (or `python3 scripts/build.py`) to regenerate the React modules, type declarations, glow variants (`scripts/glow.py`) and gallery index. Build outputs are included so consumers can install the tarball with npm alone.

Confirm the generated files and keywords are current, and lint names and SVG metadata, before you open a pull request:

```sh
python3 scripts/build.py --check
python3 scripts/lint.py
```

`npm run check` and `npm run lint` run the same commands. Add `--json` for a machine-readable report, or `--dry-run` on the build script as an alias of `--check`. A GitHub Actions workflow for these checks is pending (needs a `workflow` token scope). See [CONTRIBUTING.md](CONTRIBUTING.md) for the lint rules and the allowlist.

The gallery uses relative paths and works offline. To host it, serve `index.html`, `gallery/`, `icons/`, `glow/` and `LICENSE` together. The icon detail shows the glow variants on its light preview.
