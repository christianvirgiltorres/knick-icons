// Generated from icons/hand.svg
import { createElement as h, useId } from "react";

export function Hand({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-hand-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-hand-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-hand-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-hand-window", "d": "M8.2 14q4.9-3.7 11.2-1.9v2.5q0 5.9-5.6 5.9-2.9 0-5.6-6.5Z"}), h("g", {"id": id + "-knick-hand-rear"}, h("path", {"d": "M7.3 12.1V6a1.45 1.45 0 0 1 2.9 0v4.9h.5V4.2a1.5 1.5 0 0 1 3 0v6.5h.5V5.6a1.45 1.45 0 0 1 2.9 0v5.9h.5V8.7a1.45 1.45 0 0 1 2.9 0v5.8c0 5.2-2.5 7.1-6.7 7.1-3.6 0-5.4-1.5-7.3-4.2L3.2 12c-.9-1.7 1.1-3.2 2.5-1.9Z", "fill": "url(#" + id + "-knick-hand-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-hand-rear"}),
    h("path", {"d": "M8.2 14q4.9-3.7 11.2-1.9v2.5q0 5.9-5.6 5.9-2.9 0-5.6-6.5Z", "fill": "url(#" + id + "-knick-hand-frost)", "stroke": "url(#" + id + "-knick-hand-edge)", "strokeWidth": ".65"})
  );
}
