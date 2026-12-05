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
    h("defs", null, h("linearGradient", {"id": id + "-knick-loading-metal", "gradientUnits": "userSpaceOnUse", "x1": "13", "y1": "3", "x2": "19", "y2": "13"}, h("stop", {"stopColor": "#d1d1d7"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#585862"})), h("path", {"id": id + "-knick-loading-window", "d": "M21.27 8.71Q23.67 15.47 17.95 19.81Q12.24 24.14 6.38 20Q0.52 15.86 2.7 9.02Q4.88 2.19 12.05 2.2Q12.34 2.2 12.61 2.31Q12.87 2.42 13.08 2.63Q13.28 2.83 13.39 3.1Q13.5 3.36 13.5 3.65Q13.5 3.94 13.39 4.21Q13.28 4.47 13.07 4.68Q12.87 4.88 12.6 4.99Q12.34 5.1 12.05 5.1Q6.99 5.09 5.46 9.9Q3.92 14.72 8.05 17.63Q12.18 20.55 16.2 17.5Q20.23 14.45 18.53 9.69Q18.44 9.41 18.45 9.13Q18.47 8.84 18.59 8.58Q18.71 8.32 18.93 8.12Q19.14 7.93 19.41 7.83Q19.69 7.74 19.97 7.75Q20.26 7.77 20.52 7.89Q20.78 8.01 20.98 8.23Q21.17 8.44 21.27 8.71Z"}), h("g", {"id": id + "-knick-loading-rear"}, h("use", {"href": "#" + id + "-knick-loading-window", "fill": "url(#" + id + "-knick-loading-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.18", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-loading-rear"})
  );
}
