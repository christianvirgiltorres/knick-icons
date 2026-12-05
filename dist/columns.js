// Generated from icons/columns.svg
import { createElement as h, useId } from "react";

export function Columns({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-columns-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-columns-steel", "gradientUnits": "userSpaceOnUse", "x1": "10", "y1": "3", "x2": "13", "y2": "20"}, h("stop", {"offset": "0", "stopColor": "#bbbbbf", "stopOpacity": "1"}), h("stop", {"offset": "0.35", "stopColor": "#88888d", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#56565c", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-columns-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-columns-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-columns-window", "d": "M3.6 4.2h3.2q1.2 0 1.2 1.2v1.6q0 1.2 -1.2 1.2h-3.2q-1.2 0 -1.2 -1.2v-1.6q0 -1.2 1.2 -1.2Z"}), h("g", {"id": id + "-knick-columns-rear"}, h("rect", {"x": "2.3", "y": "4", "width": "5.8", "height": "16", "rx": "1.5", "fill": "url(#" + id + "-knick-columns-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-columns-rear"}),
    h("rect", {"x": "9.1", "y": "4", "width": "5.8", "height": "16", "rx": "1.5", "fill": "url(#" + id + "-knick-columns-steel)"}),
    h("rect", {"x": "15.9", "y": "4", "width": "5.8", "height": "16", "rx": "1.5", "fill": "url(#" + id + "-knick-columns-graphite)"}),
    h("rect", {"x": "2.4", "y": "4.2", "width": "5.6", "height": "4", "rx": "1.2", "fill": "url(#" + id + "-knick-columns-frost)", "stroke": "url(#" + id + "-knick-columns-edge)", "strokeWidth": ".65"})
  );
}
