# Contributing to Knick

The SVGs in `icons/` are the source of truth. Do not hand-edit `dist/`, `glow/` or `gallery/catalog.js`.

## Adding an icon

1. Draw a 24 × 24 icon and save it as `icons/{slug}.svg`. The filename must be kebab-case (`arrow-up`, not `ArrowUp` or `arrow_up`).
2. Include `viewBox="0 0 24 24"`, a glass path with `id="knick-{slug}-window"` and a graphite body with `id="knick-{slug}-rear"` (the glow variants are built from them), `role="img"`, a `<title id="knick-{slug}-title">`, a matching `aria-labelledby`, `id` values prefixed with `knick-{slug}-`, and the MIT license in `<metadata>`.
3. Add search terms for the slug in `keywords.json`.
4. Rebuild the React modules, glow variants and gallery catalog:

```sh
python3 scripts/build.py
# or: npm run build
```

## Checks

Run these before opening a pull request. They need only Python 3.9+ and do not require secrets. A CI workflow that runs the same commands on pull requests is pending a GitHub `workflow` token scope.

```sh
python3 scripts/build.py --check
python3 scripts/lint.py

# Machine-readable reports
python3 scripts/build.py --check --json
python3 scripts/lint.py --json
```

`npm run check` and `npm run lint` wrap the same scripts. `--dry-run` on the build script is an alias of `--check`: it regenerates into a temporary directory and never writes `dist/`, `glow/` or `gallery/catalog.js`.

If the check fails with `dist/ is stale, run \`python scripts/build.py\``, regenerate the outputs and commit them with your icon change. The check also fails when `keywords.json` is missing a slug, has an empty entry, or mentions a file that is not in `icons/`.

## Lint rules and the allowlist

`scripts/lint.py` reports:

- kebab-case slugs
- titles, including acronym casing (`QR Code`, `RSS`)
- numeric suffixes without a base icon (`music-note-2` needs `music-note`)
- incomplete pairs (`left`/`right`, `on`/`off`, `*-circle` / base, and similar)
- required metadata (`MIT` license, `role="img"`, title id / `aria-labelledby`, `knick-{slug}-` ids, `viewBox="0 0 24 24"`)
- path-data style that differs from the majority of the set

The command exits nonzero when it finds errors. Each error says what to do next. Intentional exceptions go in `scripts/lint-allowlist.json` as `{ "rule", "slug", "reason" }` entries. Pass `--allowlist path` to use a different file. Do not use the allowlist to hide a broken drawing.

To change how the glow looks, edit `scripts/glow.py` and rebuild; the diff shows every affected file.

Do not run default SVGO on these icons: it strips the license metadata, title ids, `role="img"`, and unique id prefixes.
