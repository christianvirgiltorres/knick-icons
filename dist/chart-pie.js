// Generated from icons/chart-pie.svg
import { createElement as h, useId } from "react";

export function ChartPie({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-chart-pie-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-chart-pie-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-chart-pie-window", "d": "M11 3C6.23 3.49 2.65 7.59 2.81 12.38C2.98 17.18 6.82 21.02 11.62 21.19C16.41 21.35 20.51 17.77 21 13H11V3Z"}), h("g", {"id": id + "-knick-chart-pie-rear"}, h("path", {"d": "M11 3C6.23 3.49 2.65 7.59 2.81 12.38C2.98 17.18 6.82 21.02 11.62 21.19C16.41 21.35 20.51 17.77 21 13H11V3Z", "fill": "url(#" + id + "-knick-chart-pie-metal)"}), h("path", {"d": "M13 3.02V11H21C20.91 6.62 17.38 3.1 13 3.02Z", "fill": "url(#" + id + "-knick-chart-pie-frost)"}))),
    h("use", {"href": "#" + id + "-knick-chart-pie-rear"})
  );
}
