// Generated from icons/camera.svg
import { createElement as h, useId } from "react";

export function Camera({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-camera-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#757579", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#46464a", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#171719", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-camera-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-camera-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-camera-window", "d": "M7.48 12.85a5.22 5.22 0 1 0 10.44 0a5.22 5.22 0 1 0 -10.44 0Z", "fillRule": "nonzero", "clipRule": "nonzero"}), h("clipPath", {"id": id + "-knick-camera-inside"}, h("use", {"href": "#" + id + "-knick-camera-window"})), h("mask", {"id": id + "-knick-camera-outside", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("rect", {"width": "24", "height": "24", "fill": "white"}), h("use", {"href": "#" + id + "-knick-camera-window", "fill": "black"})), h("filter", {"id": id + "-knick-camera-diffuse", "filterUnits": "userSpaceOnUse", "x": "-4", "y": "-4", "width": "32", "height": "32", "colorInterpolationFilters": "sRGB"}, h("feGaussianBlur", {"stdDeviation": "1.17"})), h("g", {"id": id + "-knick-camera-rear"}, h("path", {"d": "M4.5 6.48h3.14l1.42-2.21q.65-.98 1.87-.98h3.26q1.2 0 1.8 1.08l1.06 2.11h2.28q2.57 0 2.57 2.62v8.43q0 2.68-2.57 2.68H4.5q-2.55 0-2.55-2.68V9.1q0-2.62 2.55-2.62Z", "fill": "url(#" + id + "-knick-camera-graphite)", "stroke": "#85858c", "strokeOpacity": ".48", "strokeWidth": ".22", "strokeLinejoin": "round"}))),
    h("g", {"mask": "url(#" + id + "-knick-camera-outside)"}, h("use", {"href": "#" + id + "-knick-camera-rear"})),
    h("g", {"clipPath": "url(#" + id + "-knick-camera-inside)"}, h("g", {"filter": "url(#" + id + "-knick-camera-diffuse)", "transform": "translate(.12 .36)"}, h("use", {"href": "#" + id + "-knick-camera-rear"})), h("use", {"href": "#" + id + "-knick-camera-window", "fill": "url(#" + id + "-knick-camera-frost)"}), h("use", {"href": "#" + id + "-knick-camera-window", "fill": "none", "stroke": "url(#" + id + "-knick-camera-edge)", "strokeWidth": "0.95"})),
    h("circle", {"cx": "12.7", "cy": "12.85", "r": "2.63", "fill": "url(#" + id + "-knick-camera-graphite)"}),
    h("circle", {"cx": "13.53", "cy": "11.91", "r": "0.62", "fill": "#fff"}),
    h("circle", {"cx": "18.72", "cy": "8.5", "r": "0.74", "fill": "#e9e9eb"})
  );
}
