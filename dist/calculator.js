// Generated from icons/calculator.svg
import { createElement as h, useId } from "react";

export function Calculator({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-calculator-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-calculator-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-calculator-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-calculator-window", "d": "M7.88 4.18h8.24a2.8 2.8 0 0 1 2.8 2.8v11.66a2.8 2.8 0 0 1 -2.8 2.8h-8.24a2.8 2.8 0 0 1 -2.8 -2.8v-11.66a2.8 2.8 0 0 1 2.8 -2.8Z", "fillRule": "nonzero", "clipRule": "nonzero"}), h("clipPath", {"id": id + "-knick-calculator-inside"}, h("use", {"href": "#" + id + "-knick-calculator-window"})), h("mask", {"id": id + "-knick-calculator-outside", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("rect", {"width": "24", "height": "24", "fill": "white"}), h("use", {"href": "#" + id + "-knick-calculator-window", "fill": "black"})), h("filter", {"id": id + "-knick-calculator-diffuse", "filterUnits": "userSpaceOnUse", "x": "-4", "y": "-4", "width": "32", "height": "32", "colorInterpolationFilters": "sRGB"}, h("feGaussianBlur", {"stdDeviation": "1.17"})), h("g", {"id": id + "-knick-calculator-rear"}, h("path", {"d": "M7.48 2.51h9.04a3.15 3.15 0 0 1 3.15 3.15v11.75a3.15 3.15 0 0 1 -3.15 3.15h-9.04a3.15 3.15 0 0 1 -3.15 -3.15v-11.75a3.15 3.15 0 0 1 3.15 -3.15Z", "fill": "url(#" + id + "-knick-calculator-graphite)", "stroke": "#85858c", "strokeOpacity": ".48", "strokeWidth": ".22", "strokeLinejoin": "round"}))),
    h("g", {"mask": "url(#" + id + "-knick-calculator-outside)"}, h("use", {"href": "#" + id + "-knick-calculator-rear"})),
    h("g", {"clipPath": "url(#" + id + "-knick-calculator-inside)"}, h("g", {"filter": "url(#" + id + "-knick-calculator-diffuse)", "transform": "translate(.12 .36)"}, h("use", {"href": "#" + id + "-knick-calculator-rear"})), h("use", {"href": "#" + id + "-knick-calculator-window", "fill": "url(#" + id + "-knick-calculator-frost)"}), h("use", {"href": "#" + id + "-knick-calculator-window", "fill": "none", "stroke": "url(#" + id + "-knick-calculator-edge)", "strokeWidth": "0.95"})),
    h("path", {"d": "M8.21 6.56h7.58a0.85 0.85 0 0 1 0.85 0.85v1.79a0.85 0.85 0 0 1 -0.85 0.85h-7.58a0.85 0.85 0 0 1 -0.85 -0.85v-1.79a0.85 0.85 0 0 1 0.85 -0.85Z", "fill": "url(#" + id + "-knick-calculator-graphite)", "stroke": "#85858c", "strokeOpacity": ".48", "strokeWidth": ".22", "strokeLinejoin": "round"}),
    h("circle", {"cx": "8.28", "cy": "13", "r": "1.04", "fill": "url(#" + id + "-knick-calculator-graphite)"}),
    h("circle", {"cx": "12", "cy": "13", "r": "1.04", "fill": "url(#" + id + "-knick-calculator-graphite)"}),
    h("circle", {"cx": "15.72", "cy": "13", "r": "1.04", "fill": "url(#" + id + "-knick-calculator-graphite)"}),
    h("circle", {"cx": "8.28", "cy": "17", "r": "1.04", "fill": "url(#" + id + "-knick-calculator-graphite)"}),
    h("circle", {"cx": "12", "cy": "17", "r": "1.04", "fill": "url(#" + id + "-knick-calculator-graphite)"}),
    h("path", {"d": "M15.72 16.36v1.4", "fill": "none", "stroke": "#929297", "strokeWidth": "1.8399999999999999", "strokeLinecap": "round", "strokeLinejoin": "round"}),
    h("path", {"d": "M15.72 16.36v1.4", "fill": "none", "stroke": "url(#" + id + "-knick-calculator-graphite)", "strokeWidth": "1.63", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
