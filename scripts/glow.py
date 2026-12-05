"""Generate animated "glow" variants from the standalone icon drawings.

Pure string in, string out; icons/*.svg stays the source of truth. Every file is written by
scripts/build.py into glow/<variant>/<slug>[.light][.still].svg.

Variants
  outer  a soft halo just outside the silhouette, with a light that glides around it every 6s
  inner  a radiance breathing inside the frosted glass window every 3.6s
  both   outer + inner

Surfaces
  dark   light glow, for dark backgrounds
  light  graphite glow, for light backgrounds (an SVG <img> cannot see the page behind it,
         so the caller picks the file)

Still frames
  Browsers do not apply the page's prefers-reduced-motion inside an SVG loaded with <img>, so every
  variant also has a .still.svg frame without keyframes. GlowIcon swaps to it with <picture media>.

Every Knick icon defines knick-<slug>-window (the glass body) and knick-<slug>-rear (the graphite
body). The generator relies on both and raises GlowError with a fix when one is missing.
Animation is CSS inside the SVG and uses transform and opacity only.
"""
import re

VARIANTS = ("outer", "inner", "both")
SURFACES = ("dark", "light")

# Numbers are kept as the exact strings written into the files.
PALETTE = {
    "dark": dict(halo="#a4a4aa", halo_opacity="0.42", glint="#ffffff", shade="#1c1c1f", shade_opacity="0.6",
                 core="#ffffff", core_peak="0.62", core_still="0.37", rim="#141416"),
    "light": dict(halo="#55555b", halo_opacity="0.34", glint="#111113", shade="#ffffff", shade_opacity="0.9",
                  core="#2c2c30", core_peak="0.5", core_still="0.30", rim="#ffffff"),
}

# Extra room around the 24 x 24 art so the halo never clips at the viewBox edge.
PAD = 4
BOX = 24 + PAD * 2


class GlowError(ValueError):
    def __init__(self, message, fix):
        super().__init__(f"{message}. {fix}")
        self.fix = fix


def glow_path(slug, variant, surface="dark", animate=True):
    """Path of one generated file relative to glow/, e.g. outer/heart.light.still.svg"""
    return f"{variant}/{slug}{'.light' if surface == 'light' else ''}{'' if animate else '.still'}.svg"


def generate_glow(slug, source, variant, surface="dark", animate=True):
    c = PALETTE[surface]
    prefix = f"knick-{slug}-"
    for part in ("window", "rear"):
        if f'id="{prefix}{part}"' not in source:
            raise GlowError(
                f"icons/{slug}.svg has no #{prefix}{part}",
                "The glow generator needs the standard Knick structure: a -window glass path and a -rear graphite group",
            )
    match = re.search(r"<svg\b[^>]*>([\s\S]*)</svg>", source)
    if not match:
        raise GlowError(f"icons/{slug}.svg is not an <svg> document", "Check the file")
    body = match.group(1)

    title_match = re.search(r"<title\b[^>]*>([^<]*)</title>", source)
    title = title_match.group(1).strip() if title_match else slug
    license_match = re.search(r"<metadata>[\s\S]*?</metadata>", source)
    license_block = license_match.group(0) if license_match else ""
    defs_match = re.search(r"<defs>([\s\S]*?)</defs>", body)
    defs = defs_match.group(1).rstrip() if defs_match else ""
    # The visible drawing: everything after </defs>.
    drawing = body[body.find("</defs>") + len("</defs>"):].strip()

    # Rename ids so a glow variant can sit next to the original icon without collisions.
    p = f"kg-{slug}-"

    def rename(text):
        return text.replace(prefix, p)

    def ident(name):
        return p + name

    outer = variant != "inner"
    inner = variant != "outer"
    lo = -PAD

    still = f".kg-core{{opacity:{c['core_still']}}}.kg-rim{{opacity:.45}}" if inner else ""
    animated = []
    if outer:
        animated.append(".kg-orbit{transform-box:view-box;transform-origin:12px 12px;animation:kg-orbit 6s linear infinite}"
                        "@keyframes kg-orbit{to{transform:rotate(360deg)}}")
    if inner:
        animated.append(".kg-core{transform-box:fill-box;transform-origin:center;animation:kg-breathe 3.6s ease-in-out infinite}"
                        ".kg-rim{animation:kg-rim 3.6s ease-in-out infinite}"
                        f"@keyframes kg-breathe{{0%,100%{{opacity:.08;transform:scale(.92)}}50%{{opacity:{c['core_peak']};transform:scale(1.03)}}}}"
                        "@keyframes kg-rim{0%,100%{opacity:.75}50%{opacity:.2}}")
    stopped = ",".join(s for s in (outer and ".kg-orbit", inner and ".kg-core,.kg-rim") if s)
    animated.append(f"@media (prefers-reduced-motion:reduce){{{stopped}{{animation:none}}{still}}}")
    css = "".join(animated) if animate else still

    region = f'x="{lo}" y="{lo}" width="{BOX}" height="{BOX}"'
    glow_defs = [f'<g id="{ident("art")}">{rename(drawing)}</g>']
    if outer:
        glow_defs.append(
            f'<filter id="{ident("halo")}" filterUnits="userSpaceOnUse" {region} color-interpolation-filters="sRGB">'
            '<feMorphology in="SourceAlpha" operator="dilate" radius="0.5" result="d"/>'
            '<feGaussianBlur in="d" stdDeviation="1.55" result="b"/>'
            '<feComposite in="b" in2="SourceAlpha" operator="out" result="ring"/>'
            '<feFlood flood-color="#fff"/><feComposite in2="ring" operator="in"/></filter>'
            f'<mask id="{ident("halo-mask")}" maskUnits="userSpaceOnUse" {region}><use href="#{ident("art")}" filter="url(#{ident("halo")})"/></mask>'
            # A bright spot and a dark spot on opposite sides, orbiting the centre: light gliding over glass.
            f'<radialGradient id="{ident("glint")}" gradientUnits="userSpaceOnUse" cx="22" cy="12" r="10"><stop offset="0" stop-color="{c["glint"]}" stop-opacity="1"/><stop offset="1" stop-color="{c["glint"]}" stop-opacity="0"/></radialGradient>'
            f'<radialGradient id="{ident("shade")}" gradientUnits="userSpaceOnUse" cx="2" cy="12" r="8"><stop offset="0" stop-color="{c["shade"]}" stop-opacity="1"/><stop offset="1" stop-color="{c["shade"]}" stop-opacity="0"/></radialGradient>'
        )
    if inner:
        glow_defs.append(
            f'<clipPath id="{ident("glass")}"><use href="#{ident("window")}"/></clipPath>'
            f'<filter id="{ident("core")}" filterUnits="userSpaceOnUse" {region} color-interpolation-filters="sRGB">'
            '<feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="b"/>'
            '<feComposite in="b" in2="SourceAlpha" operator="in" result="c"/>'
            f'<feFlood flood-color="{c["core"]}"/><feComposite in2="c" operator="in"/></filter>'
            f'<filter id="{ident("rim")}" filterUnits="userSpaceOnUse" {region} color-interpolation-filters="sRGB">'
            '<feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="b"/>'
            '<feComposite in="SourceAlpha" in2="b" operator="out" result="e"/>'
            f'<feFlood flood-color="{c["rim"]}"/><feComposite in2="e" operator="in"/></filter>'
        )

    layers = []
    if outer:
        layers.append(
            f'<g mask="url(#{ident("halo-mask")})">'
            f'<rect {region} fill="{c["halo"]}" opacity="{c["halo_opacity"]}"/>'
            f'<g class="kg-orbit"><rect {region} fill="url(#{ident("glint")})"/>'
            f'<rect {region} fill="url(#{ident("shade")})" opacity="{c["shade_opacity"]}"/></g></g>'
        )
    layers.append(f'<use href="#{ident("art")}"/>')
    if inner:
        layers.append(
            f'<g clip-path="url(#{ident("glass")})">'
            f'<g class="kg-rim"><use href="#{ident("window")}" filter="url(#{ident("rim")})"/></g>'
            f'<g class="kg-core"><use href="#{ident("window")}" filter="url(#{ident("core")})"/></g></g>'
        )

    # Move intrinsic icon motion outside the glow composite so the rim and halo
    # follow the same silhouette. Still files omit the source keyframes.
    motion = re.search(r'<style data-knick-motion="">([\s\S]*?)</style>', source)
    if animate and motion:
        css += rename(motion.group(1))
        layers = [f'<g class="{ident("motion")}">' + "".join(layers) + "</g>"]

    style = f"  <style>{css}</style>\n" if css else ""
    sep_defs = "\n    "
    sep_layers = "\n  "
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{lo} {lo} {BOX} {BOX}" width="{BOX}" height="{BOX}" role="img" aria-labelledby="{ident("title")}">\n'
        f'  <title id="{ident("title")}">{title} (glow {variant}, {surface} surface{"" if animate else ", still"})</title>\n'
        f"  {license_block}\n"
        f"{style}  <defs>{rename(defs)}\n"
        f"    {sep_defs.join(glow_defs)}\n"
        "  </defs>\n"
        f"  {sep_layers.join(layers)}\n"
        "</svg>\n"
    )


def glow_files(slug, source):
    """Every glow file for one icon: 3 variants x 2 surfaces x (moving, still) = 12 files."""
    return [
        (glow_path(slug, variant, surface, animate), generate_glow(slug, source, variant, surface, animate))
        for variant in VARIANTS for surface in SURFACES for animate in (True, False)
    ]
