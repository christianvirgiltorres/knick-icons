"""Generate React and gallery entry points from the standalone icon drawings."""
import argparse
import json
import re
import sys
import tempfile
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
CATALOG = ROOT / "gallery" / "catalog.js"
KEYWORDS = ROOT / "keywords.json"
SVG = "{http://www.w3.org/2000/svg}"
ATTRIBUTES = {
    "stop-color": "stopColor", "stop-opacity": "stopOpacity", "stroke-width": "strokeWidth",
    "stroke-opacity": "strokeOpacity", "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin",
    "fill-rule": "fillRule", "clip-rule": "clipRule", "clip-path": "clipPath",
    "color-interpolation-filters": "colorInterpolationFilters", "fill-opacity": "fillOpacity",
}
STALE_DIST = "dist/ is stale, run `python scripts/build.py`"
STALE_CATALOG = "gallery/catalog.js is stale, run `python scripts/build.py`"


def react_element(node, ids):
    props = []
    for key, value in node.attrib.items():
        # Keep paint servers and masks private to each mounted copy of an icon.
        if key == "id":
            expression = 'id + ' + json.dumps('-' + value)
        elif value.startswith("url(#") or (key == "href" and value.startswith("#")):
            target = value[5:-1] if value.startswith("url(#") else value[1:]
            if target not in ids:
                raise ValueError(f"Missing SVG definition {target}")
            prefix = 'url(#' if value.startswith('url(') else '#'
            suffix = ')' if prefix.startswith('url') else ''
            expression = f'{json.dumps(prefix)} + id + {json.dumps("-" + target + suffix)}'
        else:
            expression = json.dumps(value)
        props.append(json.dumps(ATTRIBUTES.get(key, key)) + ': ' + expression)
    tag = json.dumps(node.tag.removeprefix(SVG))
    args = [tag, '{' + ', '.join(props) + '}' if props else 'null']
    args.extend(react_element(child, ids) for child in node)
    return 'h(' + ', '.join(args) + ')'


def icon_files(root=ROOT):
    return sorted((root / "icons").glob("*.svg"))


def load_keywords(root=ROOT):
    path = root / "keywords.json"
    return json.loads(path.read_text()), path


def keyword_issues(slugs, keywords):
    issues = []
    for slug in slugs:
        if slug not in keywords:
            issues.append({
                "kind": "missing_keyword",
                "path": "keywords.json",
                "slug": slug,
                "message": (
                    f"keywords.json is missing an entry for {slug}. "
                    "Add search terms for this icon, then rerun the check."
                ),
            })
        elif not str(keywords[slug]).strip():
            issues.append({
                "kind": "empty_keyword",
                "path": "keywords.json",
                "slug": slug,
                "message": (
                    f"keywords.json has an empty entry for {slug}. "
                    "Add search terms for this icon, then rerun the check."
                ),
            })
    extras = sorted(set(keywords) - set(slugs))
    for slug in extras:
        issues.append({
            "kind": "extra_keyword",
            "path": "keywords.json",
            "slug": slug,
            "message": (
                f"keywords.json has an entry for {slug}, but icons/{slug}.svg does not exist. "
                "Remove the leftover key or add the drawing."
            ),
        })
    return issues


def generate(root, dist, catalog_path, keywords):
    dist.mkdir(exist_ok=True, parents=True)
    catalog_path.parent.mkdir(exist_ok=True, parents=True)
    catalog = []
    declarations = ['import type { ReactElement, SVGProps } from "react";',
                    'export type IconProps = Omit<SVGProps<SVGSVGElement>, "ref" | "children" | "dangerouslySetInnerHTML"> & { size?: number | string; title?: string };']
    exports = []
    slugs = []
    for file in icon_files(root):
        slug = file.stem
        if not re.fullmatch(r'[a-z][a-z0-9]*(?:-[a-z0-9]+)*', slug):
            raise ValueError(f'Invalid icon name {slug}')
        slugs.append(slug)
        name = ''.join(word.title() for word in slug.split('-'))
        tree = ET.parse(file).getroot()
        ids = {elem.get('id') for elem in tree.iter() if elem.get('id')}
        children = [react_element(child, ids) for child in tree if child.tag not in (SVG+'metadata', SVG+'title')]
        drawing = ',\n    '.join(children)
        module = f'''// Generated from icons/{file.name}
import {{ createElement as h, useId }} from "react";

export function {name}({{ size = 24, title, ...props }} = {{}}) {{
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {{
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  }},
    title ? h("title", {{ id: id + "-title" }}, title) : null,
    {drawing}
  );
}}
'''
        (dist / f'{slug}.js').write_text(module)
        exports.append(f'export {{ {name} }} from "./{slug}.js";')
        declarations.append(f'export declare function {name}(props?: IconProps): ReactElement;')
        catalog.append(dict(name=slug, component=name, keywords=keywords.get(slug, ''), svg=file.read_text()))
    # Prune obsolete generated icon modules when a drawing has been renamed.
    expected = {row['name']+'.js' for row in catalog} | {'index.js'}
    for file in dist.glob('*.js'):
        if file.name not in expected and file.read_text().startswith('// Generated from icons/'):
            file.unlink()
    (dist / 'index.js').write_text('\n'.join(exports) + '\n')
    (dist / 'index.d.ts').write_text('\n'.join(declarations) + '\n')
    catalog_path.write_text('const icons = ' + json.dumps(catalog, indent=2) + ';\n')
    return slugs


def list_files(directory):
    return sorted(path for path in directory.rglob("*") if path.is_file())


def compare_tree(expected_dir, actual_dir, stale_message, path_prefix):
    issues = []
    expected = {path.relative_to(expected_dir): path for path in list_files(expected_dir)}
    actual = {path.relative_to(actual_dir): path for path in list_files(actual_dir)} if actual_dir.exists() else {}
    missing = sorted(expected.keys() - actual.keys())
    extra = sorted(actual.keys() - expected.keys())
    changed = sorted(
        rel for rel in expected.keys() & actual.keys()
        if expected[rel].read_bytes() != actual[rel].read_bytes()
    )
    if missing or extra or changed:
        details = []
        if changed:
            details.append("changed: " + ", ".join(path_prefix + str(rel) for rel in changed[:8]))
        if missing:
            details.append("missing: " + ", ".join(path_prefix + str(rel) for rel in missing[:8]))
        if extra:
            details.append("extra: " + ", ".join(path_prefix + str(rel) for rel in extra[:8]))
        issues.append({
            "kind": "stale",
            "path": path_prefix.rstrip("/"),
            "message": stale_message,
            "details": "; ".join(details),
        })
    return issues


def emit(payload, as_json, ok):
    if as_json:
        print(json.dumps(payload, indent=2))
    else:
        if ok:
            print(payload.get("message", "OK"))
        else:
            for issue in payload.get("issues", []):
                line = issue["message"]
                if issue.get("details"):
                    line += f" ({issue['details']})"
                print(line, file=sys.stderr)
    return 0 if ok else 1


def parse_args(argv):
    parser = argparse.ArgumentParser(
        description="Generate React modules and the gallery catalog from icons/."
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Regenerate into a temp directory and fail if committed outputs or keywords.json are out of date.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Same as --check: do not write dist/ or gallery/catalog.js.",
    )
    parser.add_argument(
        "--json",
        action="store_true",
        dest="as_json",
        help="Print a machine-readable report.",
    )
    return parser.parse_args(argv)


def main(argv=None):
    args = parse_args(sys.argv[1:] if argv is None else argv)
    keywords, _ = load_keywords()
    check_mode = args.check or args.dry_run

    if not check_mode:
        slugs = generate(ROOT, DIST, CATALOG, keywords)
        payload = {
            "ok": True,
            "mode": "write",
            "icons": len(slugs),
            "message": f"Wrote {len(slugs)} icons to dist/ and gallery/catalog.js.",
        }
        if args.as_json:
            return emit(payload, True, True)
        return 0

    slugs = [path.stem for path in icon_files()]
    issues = keyword_issues(slugs, keywords)
    with tempfile.TemporaryDirectory(prefix="knick-build-") as tmp:
        tmp_root = Path(tmp)
        # Point icon reads at the real repo; only generated outputs go in tmp.
        tmp_dist = tmp_root / "dist"
        tmp_catalog = tmp_root / "gallery" / "catalog.js"
        generate(ROOT, tmp_dist, tmp_catalog, keywords)
        issues.extend(compare_tree(tmp_dist, DIST, STALE_DIST, "dist/"))
        if not CATALOG.exists() or tmp_catalog.read_bytes() != CATALOG.read_bytes():
            issues.append({
                "kind": "stale",
                "path": "gallery/catalog.js",
                "message": STALE_CATALOG,
            })

    ok = not issues
    payload = {
        "ok": ok,
        "mode": "dry-run" if args.dry_run and not args.check else "check",
        "icons": len(slugs),
        "issue_count": len(issues),
        "issues": issues,
        "message": (
            "Generated outputs and keywords.json match the icons/ sources."
            if ok else f"{len(issues)} check issue(s) found."
        ),
    }
    return emit(payload, args.as_json, ok)


if __name__ == '__main__':
    sys.exit(main())
