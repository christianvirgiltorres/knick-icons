// Generated from icons/terminal.svg
import { createElement as h, useId } from "react";

export function Terminal({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-terminal-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-terminal-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-terminal-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-terminal-window", "d": "M3.9 4h16.2q1.9 0 1.9 1.9v0.2q0 1.9 -1.9 1.9h-16.2q-1.9 0 -1.9 -1.9v-0.2q0 -1.9 1.9 -1.9Z"}), h("g", {"id": id + "-knick-terminal-rear"}, h("rect", {"x": "2", "y": "4", "width": "20", "height": "16", "rx": "3.2", "fill": "url(#" + id + "-knick-terminal-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-terminal-rear"}),
    h("rect", {"x": "2", "y": "4", "width": "20", "height": "4", "rx": "1.9", "fill": "url(#" + id + "-knick-terminal-frost)", "stroke": "url(#" + id + "-knick-terminal-edge)", "strokeWidth": ".65"}),
    h("path", {"d": "m6 11 3 2.5L6 16m6 0h4", "fill": "none", "stroke": "white", "strokeWidth": "1.9", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
