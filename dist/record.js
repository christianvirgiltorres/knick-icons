// Generated from icons/record.svg
import { createElement as h, useId } from "react";

export function Record({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-record-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#757579", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#46464a", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#171719", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-record-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-record-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-record-window", "d": "M2.57 12a9.43 9.43 0 1 0 18.86 0a9.43 9.43 0 1 0 -18.86 0Z", "fillRule": "nonzero", "clipRule": "nonzero"}), h("clipPath", {"id": id + "-knick-record-inside"}, h("use", {"href": "#" + id + "-knick-record-window"})), h("mask", {"id": id + "-knick-record-outside", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("rect", {"width": "24", "height": "24", "fill": "white"}), h("use", {"href": "#" + id + "-knick-record-window", "fill": "black"})), h("filter", {"id": id + "-knick-record-diffuse", "filterUnits": "userSpaceOnUse", "x": "-4", "y": "-4", "width": "32", "height": "32", "colorInterpolationFilters": "sRGB"}, h("feGaussianBlur", {"stdDeviation": "1.17"})), h("g", {"id": id + "-knick-record-rear"}, h("circle", {"cx": "12", "cy": "12.6", "r": "8.65", "fill": "url(#" + id + "-knick-record-graphite)"}))),
    h("g", {"mask": "url(#" + id + "-knick-record-outside)"}, h("use", {"href": "#" + id + "-knick-record-rear"})),
    h("g", {"clipPath": "url(#" + id + "-knick-record-inside)"}, h("g", {"filter": "url(#" + id + "-knick-record-diffuse)", "transform": "translate(.12 .36)"}, h("use", {"href": "#" + id + "-knick-record-rear"})), h("use", {"href": "#" + id + "-knick-record-window", "fill": "url(#" + id + "-knick-record-frost)"}), h("use", {"href": "#" + id + "-knick-record-window", "fill": "none", "stroke": "url(#" + id + "-knick-record-edge)", "strokeWidth": "0.95"})),
    h("circle", {"cx": "12", "cy": "12", "r": "4.72", "fill": "url(#" + id + "-knick-record-graphite)"})
  );
}
