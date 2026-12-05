// Generated from icons/filter.svg
import { createElement as h, useId } from "react";

export function Filter({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-filter-window", "d": "M3.3 3.8h17.4q1.42 0 .55 1.25l-6.42 8.4q-.6.72-.6 1.7v3.35q0 .68-.58 1.12l-3.18 2.02q-.82.5-.82-.56v-6.1q0-.9-.6-1.61L2.73 5.06q-.85-1.26.57-1.26Z"}), h("linearGradient", {"id": id + "-knick-filter-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-filter-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-filter-rear", "href": "#" + id + "-knick-filter-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-filter-window", "fill": "url(#" + id + "-knick-filter-face)", "stroke": "url(#" + id + "-knick-filter-rim)", "strokeWidth": ".34"})
  );
}
