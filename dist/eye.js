// Generated from icons/eye.svg
import { createElement as h, useId } from "react";

export function Eye({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-eye-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-eye-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-eye-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-eye-window", "d": "M2.05 11.1C4.4 6.9 7.9 4.8 12 4.8s7.65 2.3 9.9 6.4q.45.78-.06 1.62C19.3 17.1 16 19.1 12 19.1s-7.82-2.48-9.95-6.46q-.4-.77 0-1.54Z", "fillRule": "nonzero", "clipRule": "nonzero"}), h("clipPath", {"id": id + "-knick-eye-inside"}, h("use", {"href": "#" + id + "-knick-eye-window"})), h("mask", {"id": id + "-knick-eye-outside", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("rect", {"width": "24", "height": "24", "fill": "white"}), h("use", {"href": "#" + id + "-knick-eye-window", "fill": "black"})), h("filter", {"id": id + "-knick-eye-diffuse", "filterUnits": "userSpaceOnUse", "x": "-4", "y": "-4", "width": "32", "height": "32", "colorInterpolationFilters": "sRGB"}, h("feGaussianBlur", {"stdDeviation": "1.17"})), h("g", {"id": id + "-knick-eye-rear"}, h("circle", {"cx": "12.1", "cy": "12.05", "r": "4.7", "fill": "url(#" + id + "-knick-eye-graphite)"}))),
    h("g", {"mask": "url(#" + id + "-knick-eye-outside)"}, h("use", {"href": "#" + id + "-knick-eye-rear"})),
    h("g", {"clipPath": "url(#" + id + "-knick-eye-inside)"}, h("g", {"filter": "url(#" + id + "-knick-eye-diffuse)", "transform": "translate(.12 .36)"}, h("use", {"href": "#" + id + "-knick-eye-rear"})), h("use", {"href": "#" + id + "-knick-eye-window", "fill": "url(#" + id + "-knick-eye-frost)"}), h("use", {"href": "#" + id + "-knick-eye-window", "fill": "none", "stroke": "url(#" + id + "-knick-eye-edge)", "strokeWidth": "0.95"})),
    h("circle", {"cx": "12.15", "cy": "11.9", "r": "3.6", "fill": "url(#" + id + "-knick-eye-graphite)"}),
    h("circle", {"cx": "13.05", "cy": "10.75", "r": "0.74", "fill": "#ededf0"})
  );
}
