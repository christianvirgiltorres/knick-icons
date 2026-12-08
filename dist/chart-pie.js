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
    h("defs", null, h("linearGradient", {"id": id + "-knick-chart-pie-metal", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#d4d4da"}), h("stop", {"offset": "0.27", "stopColor": "#aaaab4"}), h("stop", {"offset": "0.66", "stopColor": "#82828e"}), h("stop", {"offset": "1", "stopColor": "#555561"})), h("linearGradient", {"id": id + "-knick-chart-pie-frost", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#d4d4dd"}), h("stop", {"offset": "0.27", "stopColor": "#b9b9c4"}), h("stop", {"offset": "0.66", "stopColor": "#9797a4"}), h("stop", {"offset": "1", "stopColor": "#72727f"})), h("path", {"id": id + "-knick-chart-pie-window", "d": "M11 3C6.23 3.49 2.65 7.59 2.81 12.38C2.98 17.18 6.82 21.02 11.62 21.19C16.41 21.35 20.51 17.77 21 13H11V3Z"}), h("g", {"id": id + "-knick-chart-pie-rear"}, h("use", {"href": "#" + id + "-knick-chart-pie-window", "transform": "translate(0.12 0.47)", "fill": "#55555f"}), h("path", {"d": "M11 3C6.23 3.49 2.65 7.59 2.81 12.38C2.98 17.18 6.82 21.02 11.62 21.19C16.41 21.35 20.51 17.77 21 13H11V3Z", "fill": "url(#" + id + "-knick-chart-pie-metal)", "stroke": "url(#" + id + "-knick-chart-pie-bevel)", "strokeWidth": "0.35", "strokeLinejoin": "round"}), h("path", {"d": "M13 3.02V11H21C20.91 6.62 17.38 3.1 13 3.02Z", "fill": "url(#" + id + "-knick-chart-pie-frost)", "stroke": "url(#" + id + "-knick-chart-pie-bevel)", "strokeWidth": "0.28", "strokeLinejoin": "round"})), h("linearGradient", {"id": id + "-knick-chart-pie-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-chart-pie-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.19", "dy": "0.66"}), h("feGaussianBlur", {"stdDeviation": "0.49"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"})))),
    h("g", {"filter": "url(#" + id + "-knick-chart-pie-cast)"}, h("use", {"href": "#" + id + "-knick-chart-pie-rear"}))
  );
}
