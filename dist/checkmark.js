// Generated from icons/checkmark.svg
import { createElement as h, useId } from "react";

export function Checkmark({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-checkmark-window", "d": "M4.94 11.06 9.19 15.31 18.85 5.47Q19.1 5.23 19.42 5.09Q19.74 4.95 20.08 4.95Q20.43 4.95 20.75 5.08Q21.08 5.21 21.33 5.45Q21.57 5.7 21.71 6.02Q21.85 6.34 21.85 6.68Q21.85 7.03 21.72 7.35Q21.59 7.68 21.35 7.93L10.45 19.03Q10.44 19.03 10.44 19.04Q10.19 19.28 9.87 19.42Q9.55 19.55 9.2 19.55Q8.85 19.55 8.53 19.42Q8.21 19.28 7.96 19.04L2.46 13.54Q2.22 13.29 2.08 12.97Q1.95 12.65 1.95 12.3Q1.95 11.95 2.08 11.63Q2.22 11.31 2.46 11.06Q2.71 10.82 3.03 10.68Q3.35 10.55 3.7 10.55Q4.05 10.55 4.37 10.68Q4.69 10.82 4.94 11.06Z"}), h("linearGradient", {"id": id + "-knick-checkmark-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-checkmark-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-checkmark-rear", "href": "#" + id + "-knick-checkmark-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-checkmark-window", "fill": "url(#" + id + "-knick-checkmark-face)", "stroke": "url(#" + id + "-knick-checkmark-rim)", "strokeWidth": ".34"})
  );
}
