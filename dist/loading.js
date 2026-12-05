// Generated from icons/loading.svg
import { createElement as h, useId } from "react";

export function Loading({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-loading-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-loading-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("path", {"id": id + "-knick-loading-window", "d": "M2.21 9.25Q3.18 5.85 6.21 3.91Q6.49 3.73 6.81 3.68Q7.13 3.62 7.45 3.69Q7.77 3.76 8.04 3.95Q8.31 4.13 8.49 4.41Q8.67 4.69 8.72 5.01Q8.78 5.33 8.71 5.65Q8.64 5.97 8.45 6.24Q8.27 6.51 7.99 6.69Q6.02 7.95 5.39 10.15Q5.30 10.47 5.09 10.73Q4.89 10.98 4.60 11.14Q4.31 11.30 3.99 11.34Q3.66 11.38 3.35 11.29Q3.03 11.20 2.77 10.99Q2.52 10.79 2.36 10.50Q2.20 10.21 2.16 9.89Q2.12 9.56 2.21 9.25Z"}), h("g", {"id": id + "-knick-loading-rear"}, h("path", {"d": "M12 3.6a8.4 8.4 0 1 1-8.4 8.4", "fill": "none", "stroke": "url(#" + id + "-knick-loading-graphite)", "strokeWidth": "3.3", "strokeLinecap": "round", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-loading-rear"}),
    h("path", {"d": "M3.8 9.7q.8-2.8 3.3-4.4", "fill": "none", "stroke": "url(#" + id + "-knick-loading-frost)", "strokeWidth": "3.3", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
