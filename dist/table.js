// Generated from icons/table.svg
import { createElement as h, useId } from "react";

export function Table({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-table-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-table-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-table-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-table-window", "d": "M4.6 9h14.8q1 0 1 1v7.5q0 1 -1 1h-14.8q-1 0 -1 -1v-7.5q0 -1 1 -1Z"}), h("g", {"id": id + "-knick-table-rear"}, h("rect", {"x": "2.4", "y": "4", "width": "19.2", "height": "16", "rx": "2.2", "fill": "url(#" + id + "-knick-table-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-table-rear"}),
    h("rect", {"x": "3.6", "y": "9", "width": "16.8", "height": "9.5", "rx": "1", "fill": "url(#" + id + "-knick-table-frost)", "stroke": "url(#" + id + "-knick-table-edge)", "strokeWidth": ".65"}),
    h("path", {"d": "M9 9v9.8m6-9.8v9.8M3.4 13.9h17.2", "fill": "none", "stroke": "url(#" + id + "-knick-table-graphite)", "strokeWidth": "1.45", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
