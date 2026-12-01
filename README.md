# Knick icons

162 original static glass icons, drawn on a 24 × 24 grid. The MIT license covers the SVG artwork and code. The standalone SVGs include the license notice.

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
npm install /path/to/knick-icons-0.2.0.tgz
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

## Maintaining the collection

Use Python 3.9+ and Node.js with npm to rebuild. The SVGs in `icons/` are the source of truth. Add a standalone drawing with its MIT metadata and kebab-case filename, then add its search terms to `keywords.json`. Run `npm run build` (or `python3 scripts/build.py`) to regenerate the React modules, type declarations and gallery index. Build outputs are included so consumers can install the tarball with npm alone.

Confirm the generated files and keywords are current, and lint names and SVG metadata, before you open a pull request:

```sh
python3 scripts/build.py --check
python3 scripts/lint.py
```

`npm run check` and `npm run lint` run the same commands. Add `--json` for a machine-readable report, or `--dry-run` on the build script as an alias of `--check`. A GitHub Actions workflow for these checks is pending (needs a `workflow` token scope). See [CONTRIBUTING.md](CONTRIBUTING.md) for the lint rules and the allowlist.

The gallery uses relative paths and works offline. To host it, serve `index.html`, `gallery/`, `icons/` and `LICENSE` together.
