// Generated from icons/database.svg
import { createElement as h, useId } from "react";

export function Database({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-database-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-database-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-database-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-database-window", "d": "M3.5 6.3a8.5 3.6 0 1 0 17 0a8.5 3.6 0 1 0 -17 0Z"}), h("g", {"id": id + "-knick-database-rear"}, h("path", {"d": "M3.5 6h17v11.6c0 4.8-17 4.8-17 0Z", "fill": "url(#" + id + "-knick-database-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-database-rear"}),
    h("ellipse", {"cx": "12", "cy": "6.3", "rx": "8.5", "ry": "3.6", "fill": "url(#" + id + "-knick-database-frost)", "stroke": "url(#" + id + "-knick-database-edge)", "strokeWidth": ".65"}),
    h("path", {"d": "M4.4 12q7.6 4.5 15.2 0", "fill": "none", "stroke": "url(#" + id + "-knick-database-frost)", "strokeWidth": "1.5", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
