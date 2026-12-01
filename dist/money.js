// Generated from icons/money.svg
import { createElement as h, useId } from "react";

export function Money({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-money-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#757579", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#46464a", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#171719", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-money-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-money-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-money-window", "d": "M5.13 7.13h13.73a2.6 2.6 0 0 1 2.6 2.6v7.39a2.6 2.6 0 0 1 -2.6 2.6h-13.73a2.6 2.6 0 0 1 -2.6 -2.6v-7.39a2.6 2.6 0 0 1 2.6 -2.6Z", "fillRule": "nonzero", "clipRule": "nonzero"}), h("clipPath", {"id": id + "-knick-money-inside"}, h("use", {"href": "#" + id + "-knick-money-window"})), h("mask", {"id": id + "-knick-money-outside", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("rect", {"width": "24", "height": "24", "fill": "white"}), h("use", {"href": "#" + id + "-knick-money-window", "fill": "black"})), h("filter", {"id": id + "-knick-money-diffuse", "filterUnits": "userSpaceOnUse", "x": "-4", "y": "-4", "width": "32", "height": "32", "colorInterpolationFilters": "sRGB"}, h("feGaussianBlur", {"stdDeviation": "1.17"})), h("g", {"id": id + "-knick-money-rear"}, h("g", {"transform": "rotate(-9 12 12)"}, h("path", {"d": "M5.69 5.1h13.2a2.25 2.25 0 0 1 2.25 2.25v7.28a2.25 2.25 0 0 1 -2.25 2.25h-13.2a2.25 2.25 0 0 1 -2.25 -2.25v-7.28a2.25 2.25 0 0 1 2.25 -2.25Z", "fill": "url(#" + id + "-knick-money-graphite)", "stroke": "#85858c", "strokeOpacity": ".48", "strokeWidth": ".22", "strokeLinejoin": "round"})))),
    h("g", {"mask": "url(#" + id + "-knick-money-outside)"}, h("use", {"href": "#" + id + "-knick-money-rear"})),
    h("g", {"clipPath": "url(#" + id + "-knick-money-inside)"}, h("g", {"filter": "url(#" + id + "-knick-money-diffuse)", "transform": "translate(.12 .36)"}, h("use", {"href": "#" + id + "-knick-money-rear"})), h("use", {"href": "#" + id + "-knick-money-window", "fill": "url(#" + id + "-knick-money-frost)"}), h("use", {"href": "#" + id + "-knick-money-window", "fill": "none", "stroke": "url(#" + id + "-knick-money-edge)", "strokeWidth": "0.95"})),
    h("circle", {"cx": "12", "cy": "13.43", "r": "3.1", "fill": "url(#" + id + "-knick-money-graphite)"}),
    h("circle", {"cx": "6.36", "cy": "13.43", "r": "0.85", "fill": "url(#" + id + "-knick-money-graphite)"}),
    h("circle", {"cx": "17.64", "cy": "13.43", "r": "0.85", "fill": "url(#" + id + "-knick-money-graphite)"}),
    h("path", {"d": "M3.74 11.08q0-2.82 2.63-2.82h5.94", "fill": "none", "stroke": "url(#" + id + "-knick-money-edge)", "strokeWidth": "0.52", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
