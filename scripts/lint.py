"""Lint icon names, titles, pairs, and required SVG metadata."""
import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_ALLOWLIST = Path(__file__).resolve().parent / "lint-allowlist.json"
SVG = "{http://www.w3.org/2000/svg}"
SLUG_PATTERN = re.compile(r"[a-z][a-z0-9]*(?:-[a-z0-9]+)*")
SPACED_PATH = re.compile(r"[MmLlHhVvCcSsQqTtAaZz]\s+-?\d")
COMPACT_PATH = re.compile(r"[MmLlHhVvCcSsQqTtAaZz]-?\d")
NUMERIC_SUFFIX = re.compile(r"^(.+)-(\d+)$")
VIEWBOX = "0 0 24 24"
ACRONYMS = {
    "qr": "QR",
    "rss": "RSS",
    "id": "ID",
    "url": "URL",
    "uri": "URI",
    "api": "API",
    "html": "HTML",
    "css": "CSS",
    "svg": "SVG",
    "png": "PNG",
    "usb": "USB",
    "gps": "GPS",
    "ai": "AI",
    "ui": "UI",
}
# Second item is the expected partner suffix when the first is present.
DIRECTIONAL_PAIRS = (
    ("left", "right"),
    ("right", "left"),
    ("up", "down"),
    ("down", "up"),
    ("in", "out"),
    ("out", "in"),
    ("on", "off"),
    ("off", "on"),
    ("maximize", "minimize"),
    ("minimize", "maximize"),
    ("clockwise", "counterclockwise"),
    ("counterclockwise", "clockwise"),
)
# For -off / -on, the unsuffixed base also counts as a valid partner.
BASE_COUNTS_FOR = {"on", "off"}


def expected_title(slug):
    parts = []
    for word in slug.split("-"):
        if word in ACRONYMS:
            parts.append(ACRONYMS[word])
        else:
            parts.append(word[:1].upper() + word[1:])
    return " ".join(parts)


def load_allowlist(path):
    if path is None or not path.exists():
        return set()
    data = json.loads(path.read_text())
    entries = data.get("exceptions", data if isinstance(data, list) else [])
    allowed = set()
    for item in entries:
        rule = item.get("rule")
        slug = item.get("slug")
        if rule and slug:
            allowed.add((rule, slug))
    return allowed


def parse_svg(path):
    raw = path.read_text()
    root = ET.fromstring(raw)
    return raw, root


def local(tag):
    return tag.removeprefix(SVG)


def path_data_values(raw):
    return re.findall(r'\bd="([^"]*)"', raw)


def path_style(raw):
    spaced = compact = False
    for data in path_data_values(raw):
        if SPACED_PATH.search(data):
            spaced = True
        if COMPACT_PATH.search(data):
            compact = True
    if spaced and compact:
        return "mixed"
    if spaced:
        return "spaced"
    if compact:
        return "compact"
    return "none"


def metadata_text(root):
    chunks = []
    for elem in root.iter():
        if local(elem.tag) == "metadata":
            chunks.append("".join(elem.itertext()))
    return "\n".join(chunks)


def lint_collection(root=ROOT, allowlist_path=DEFAULT_ALLOWLIST):
    allowed = load_allowlist(allowlist_path)
    files = sorted((root / "icons").glob("*.svg"))
    slugs = [path.stem for path in files]
    slugset = set(slugs)
    findings = []

    styles = []
    parsed = []
    for path in files:
        try:
            raw, tree = parse_svg(path)
        except ET.ParseError as exc:
            findings.append(finding(
                "invalid-svg",
                path.stem,
                path,
                f"{path} is not well-formed XML ({exc}).",
                "Fix the SVG markup so it parses, then rerun python3 scripts/lint.py.",
            ))
            continue
        parsed.append((path, raw, tree))
        styles.append((path.stem, path_style(raw)))

    style_counts = Counter(style for _, style in styles if style in {"spaced", "compact"})
    majority = None
    if style_counts:
        majority = style_counts.most_common(1)[0][0]
        alternative = "compact" if majority == "spaced" else "spaced"

    for path, raw, tree in parsed:
        slug = path.stem
        rel = path.relative_to(root).as_posix() if path.is_relative_to(root) else str(path)

        if not SLUG_PATTERN.fullmatch(slug):
            findings.append(finding(
                "slug-format",
                slug,
                path,
                f"{rel} is not kebab-case (expected [a-z][a-z0-9]*(?:-[a-z0-9]+)*).",
                f"Rename the file to a lowercase kebab-case slug such as {slug.lower().replace('_', '-')}.svg.",
            ))

        title_el = next((el for el in tree.iter() if local(el.tag) == "title"), None)
        title_text = "".join(title_el.itertext()).strip() if title_el is not None else ""
        wanted = expected_title(slug)
        if title_text != wanted:
            findings.append(finding(
                "title-acronym",
                slug,
                path,
                f"The <title> of {rel} is {title_text!r}, expected {wanted!r}.",
                f"Change the <title> text to {wanted!r}, or add this slug to {allowlist_hint(allowlist_path)} if it is intentional.",
            ))

        match = NUMERIC_SUFFIX.fullmatch(slug)
        if match and match.group(1) not in slugset:
            base = match.group(1)
            findings.append(finding(
                "numeric-suffix-without-base",
                slug,
                path,
                f"{slug} has a numeric suffix, but icons/{base}.svg does not exist.",
                f"Add icons/{base}.svg, rename {rel} to drop the suffix, or allowlist this slug if the numbered name is intentional.",
            ))

        for suffix, partner_suffix in DIRECTIONAL_PAIRS:
            token = "-" + suffix
            if not slug.endswith(token):
                continue
            base = slug[:-len(token)]
            partner = f"{base}-{partner_suffix}"
            if partner in slugset:
                continue
            if suffix in BASE_COUNTS_FOR and base in slugset:
                continue
            findings.append(finding(
                "incomplete-pair",
                slug,
                path,
                f"{slug} has no partner icon {partner}.",
                f"Add icons/{partner}.svg, or add {slug} to {allowlist_hint(allowlist_path)} if the incomplete pair is intentional.",
            ))
            break

        if slug.endswith("-circle"):
            base = slug[: -len("-circle")]
            if base and base not in slugset:
                findings.append(finding(
                    "incomplete-pair",
                    slug,
                    path,
                    f"{slug} has no base icon {base}.",
                    f"Add icons/{base}.svg, or add {slug} to {allowlist_hint(allowlist_path)} if this circle-only name is intentional.",
                ))

        role = tree.get("role")
        if role != "img":
            findings.append(finding(
                "role-img",
                slug,
                path,
                f"{rel} is missing role=\"img\" on the root <svg> (found {role!r}).",
                "Set role=\"img\" on the root <svg> element.",
            ))

        viewbox = tree.get("viewBox") or tree.get("viewbox")
        if viewbox != VIEWBOX:
            findings.append(finding(
                "viewbox",
                slug,
                path,
                f"{rel} has viewBox={viewbox!r}, expected {VIEWBOX!r}.",
                f"Set viewBox=\"{VIEWBOX}\" on the root <svg>.",
            ))

        meta = metadata_text(tree)
        if "MIT License" not in meta:
            findings.append(finding(
                "license-metadata",
                slug,
                path,
                f"{rel} is missing the MIT license text in <metadata>.",
                "Copy the project MIT license into a <metadata> element inside the SVG.",
            ))

        labelledby = tree.get("aria-labelledby")
        title_id = title_el.get("id") if title_el is not None else None
        expected_id = f"knick-{slug}-title"
        if title_el is None:
            findings.append(finding(
                "title-aria",
                slug,
                path,
                f"{rel} is missing a <title> element.",
                f"Add <title id=\"{expected_id}\">{wanted}</title> and set aria-labelledby=\"{expected_id}\" on the root <svg>.",
            ))
        elif title_id != expected_id or labelledby != expected_id:
            findings.append(finding(
                "title-aria",
                slug,
                path,
                f"{rel} has title id={title_id!r} and aria-labelledby={labelledby!r}, expected both to be {expected_id!r}.",
                f"Set <title id=\"{expected_id}\"> and aria-labelledby=\"{expected_id}\" so they match.",
            ))

        for elem in tree.iter():
            ident = elem.get("id")
            if ident and not ident.startswith(f"knick-{slug}-"):
                findings.append(finding(
                    "id-prefix",
                    slug,
                    path,
                    f"{rel} has id={ident!r}, which is not prefixed with knick-{slug}-.",
                    f"Rename the id to start with knick-{slug}-, and update every url(#...) / href reference.",
                ))

        style = path_style(raw)
        if majority and style not in {majority, "none"}:
            findings.append(finding(
                "path-style",
                slug,
                path,
                f"{rel} uses {style} path data, but most icons use {majority} path data.",
                f"Rewrite the path d attributes to the {majority} style used by the rest of the set "
                f"(for example {'M12 2.8' if majority == 'compact' else 'M 12.00 7.00'}), "
                f"or add this slug to {allowlist_hint(allowlist_path)} if the spacing is intentional.",
            ))

    for item in findings:
        item["allowlisted"] = (item["rule"], item["slug"]) in allowed

    return findings


def allowlist_hint(path):
    if path is None:
        return "the lint allowlist"
    try:
        return path.relative_to(ROOT).as_posix()
    except ValueError:
        return str(path)


def finding(rule, slug, path, message, fix):
    rel = path
    if isinstance(path, Path):
        try:
            rel = path.relative_to(ROOT).as_posix()
        except ValueError:
            rel = str(path)
    return {
        "rule": rule,
        "slug": slug,
        "path": rel,
        "message": message,
        "fix": fix,
        "allowlisted": False,
    }


def parse_args(argv):
    parser = argparse.ArgumentParser(description="Lint Knick icon names, titles, pairs, and SVG metadata.")
    parser.add_argument("--json", action="store_true", dest="as_json", help="Print a machine-readable report.")
    parser.add_argument(
        "--allowlist",
        type=Path,
        default=DEFAULT_ALLOWLIST,
        help="JSON file of intentional exceptions (default: scripts/lint-allowlist.json).",
    )
    return parser.parse_args(argv)


def main(argv=None):
    args = parse_args(sys.argv[1:] if argv is None else argv)
    findings = lint_collection(ROOT, args.allowlist)
    errors = [item for item in findings if not item["allowlisted"]]
    allowlisted = [item for item in findings if item["allowlisted"]]
    counts = Counter(item["rule"] for item in findings)
    error_counts = Counter(item["rule"] for item in errors)
    ok = not errors
    payload = {
        "ok": ok,
        "error_count": len(errors),
        "allowlisted_count": len(allowlisted),
        "counts_by_rule": dict(sorted(counts.items())),
        "error_counts_by_rule": dict(sorted(error_counts.items())),
        "findings": findings,
        "message": (
            "No lint errors."
            if ok else f"{len(errors)} lint error(s) found. See each finding's fix for what to do next."
        ),
    }
    if args.as_json:
        print(json.dumps(payload, indent=2))
    else:
        if errors:
            for item in errors:
                print(f"error [{item['rule']}] {item['path']}: {item['message']}", file=sys.stderr)
                print(f"  next: {item['fix']}", file=sys.stderr)
        if allowlisted:
            print(f"{len(allowlisted)} allowlisted finding(s):")
            for item in allowlisted:
                print(f"  allowlisted [{item['rule']}] {item['path']}: {item['message']}")
        if ok and not allowlisted:
            print("No lint errors.")
        elif ok:
            print("No lint errors (remaining findings are allowlisted).")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
