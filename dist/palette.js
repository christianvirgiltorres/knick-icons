// Generated from icons/palette.svg
import { createElement as h, useId } from "react";

export function Palette({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-palette-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#757579", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#46464a", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#171719", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-palette-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-palette-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-palette-window", "d": "M12.08 2.8c5.79-.15 9.91 3.59 9.41 7.57-.43 3.37-3.6 3.52-5.67 3.42-2.19-.11-2.61 1.29-1.59 2.85 1.54 2.9-.56 4.75-3.3 4.52-5.69-.39-9.1-4.63-8.32-9.93.68-4.53 4.36-8.3 9.47-8.43Z", "fillRule": "nonzero", "clipRule": "nonzero"}), h("clipPath", {"id": id + "-knick-palette-inside"}, h("use", {"href": "#" + id + "-knick-palette-window"})), h("mask", {"id": id + "-knick-palette-outside", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("rect", {"width": "24", "height": "24", "fill": "white"}), h("use", {"href": "#" + id + "-knick-palette-window", "fill": "black"})), h("filter", {"id": id + "-knick-palette-diffuse", "filterUnits": "userSpaceOnUse", "x": "-4", "y": "-4", "width": "32", "height": "32", "colorInterpolationFilters": "sRGB"}, h("feGaussianBlur", {"stdDeviation": "1.17"})), h("g", {"id": id + "-knick-palette-rear"}, h("g", {"transform": "translate(-0.5 0.84)"}, h("path", {"d": "M12.08 2.8c5.79-.15 9.91 3.59 9.41 7.57-.43 3.37-3.6 3.52-5.67 3.42-2.19-.11-2.61 1.29-1.59 2.85 1.54 2.9-.56 4.75-3.3 4.52-5.69-.39-9.1-4.63-8.32-9.93.68-4.53 4.36-8.3 9.47-8.43Z", "fill": "url(#" + id + "-knick-palette-graphite)", "stroke": "#85858c", "strokeOpacity": ".48", "strokeWidth": ".22", "strokeLinejoin": "round"})))),
    h("g", {"mask": "url(#" + id + "-knick-palette-outside)"}, h("use", {"href": "#" + id + "-knick-palette-rear"})),
    h("g", {"clipPath": "url(#" + id + "-knick-palette-inside)"}, h("g", {"filter": "url(#" + id + "-knick-palette-diffuse)", "transform": "translate(.12 .36)"}, h("use", {"href": "#" + id + "-knick-palette-rear"})), h("use", {"href": "#" + id + "-knick-palette-window", "fill": "url(#" + id + "-knick-palette-frost)"}), h("use", {"href": "#" + id + "-knick-palette-window", "fill": "none", "stroke": "url(#" + id + "-knick-palette-edge)", "strokeWidth": "0.95"})),
    h("circle", {"cx": "7.05", "cy": "10.73", "r": "1.35", "fill": "url(#" + id + "-knick-palette-graphite)"}),
    h("circle", {"cx": "10.23", "cy": "7.16", "r": "1.35", "fill": "url(#" + id + "-knick-palette-graphite)"}),
    h("circle", {"cx": "14.64", "cy": "6.89", "r": "1.35", "fill": "url(#" + id + "-knick-palette-graphite)"}),
    h("circle", {"cx": "17.93", "cy": "9.73", "r": "1.35", "fill": "url(#" + id + "-knick-palette-graphite)"}),
    h("circle", {"cx": "8.43", "cy": "16.21", "r": "1.64", "fill": "url(#" + id + "-knick-palette-graphite)"})
  );
}
