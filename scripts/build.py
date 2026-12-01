"""Generate React and gallery entry points from the standalone icon drawings."""
import json
import re
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
SVG = "{http://www.w3.org/2000/svg}"
ATTRIBUTES = {
    "stop-color": "stopColor", "stop-opacity": "stopOpacity", "stroke-width": "strokeWidth",
    "stroke-opacity": "strokeOpacity", "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin",
    "fill-rule": "fillRule", "clip-rule": "clipRule", "clip-path": "clipPath",
    "color-interpolation-filters": "colorInterpolationFilters", "fill-opacity": "fillOpacity",
}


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


def main():
    DIST.mkdir(exist_ok=True)
    catalog = []
    declarations = ['import type { ReactElement, SVGProps } from "react";',
                    'export type IconProps = Omit<SVGProps<SVGSVGElement>, "ref" | "children" | "dangerouslySetInnerHTML"> & { size?: number | string; title?: string };']
    exports = []
    keywords = json.loads((ROOT / 'keywords.json').read_text())
    for file in sorted((ROOT / "icons").glob("*.svg")):
        slug = file.stem
        if not re.fullmatch(r'[a-z][a-z0-9]*(?:-[a-z0-9]+)*', slug):
            raise ValueError(f'Invalid icon name {slug}')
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
        (DIST / f'{slug}.js').write_text(module)
        exports.append(f'export {{ {name} }} from "./{slug}.js";')
        declarations.append(f'export declare function {name}(props?: IconProps): ReactElement;')
        catalog.append(dict(name=slug, component=name, keywords=keywords.get(slug, ''), svg=file.read_text()))
    # Prune obsolete generated icon modules when a drawing has been renamed.
    expected = {row['name']+'.js' for row in catalog} | {'index.js'}
    for file in DIST.glob('*.js'):
        if file.name not in expected and file.read_text().startswith('// Generated from icons/'):
            file.unlink()
    (DIST / 'index.js').write_text('\n'.join(exports) + '\n')
    (DIST / 'index.d.ts').write_text('\n'.join(declarations) + '\n')
    (ROOT / 'gallery/catalog.js').write_text('const icons = ' + json.dumps(catalog, indent=2) + ';\n')


if __name__ == '__main__':
    main()
