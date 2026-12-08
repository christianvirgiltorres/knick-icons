// Generated from icons/folder-open.svg
import { createElement as h, useId } from "react";

export function FolderOpen({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-folder-open-face", "x1": ".18", "y1": "0", "x2": ".73", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#d8d8df"}), h("stop", {"offset": ".28", "stopColor": "#c6c6cf"}), h("stop", {"offset": ".73", "stopColor": "#a8a9b3"}), h("stop", {"offset": "1", "stopColor": "#91929e"})), h("linearGradient", {"id": id + "-knick-folder-open-graphite", "x1": ".18", "y1": "0", "x2": ".73", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#9899a4"}), h("stop", {"offset": ".36", "stopColor": "#747480"}), h("stop", {"offset": "1", "stopColor": "#4e4f5a"})), h("linearGradient", {"id": id + "-knick-folder-open-edge", "x1": ".18", "y1": "0", "x2": ".73", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#f3f3f7"}), h("stop", {"offset": ".38", "stopColor": "#d3d3db"}), h("stop", {"offset": "1", "stopColor": "#767782"})), h("path", {"id": id + "-knick-folder-open-window", "d": "M2.62 18.73 7.34 13.51q.62-.74 1.63-.83l12.28-1.8q1.32-.09.68 1.18l-3.56 6.86q-.51.98-1.61 1.04l-12.92.57q-2.25.1-1.22-1.80Z"}), h("g", {"id": id + "-knick-folder-open-rear"}, h("path", {"d": "M2.15 17.92V6.93q0-2.26 2.31-2.26h4.46l2.13 2.05h6.52q2.01 0 2.01 2v6.93l-2.7 3.4-12.4.81q-2.33.11-2.33-1.94Z", "fill": "url(#" + id + "-knick-folder-open-graphite)", "stroke": "url(#" + id + "-knick-folder-open-edge)", "strokeWidth": ".25"}), h("path", {"d": "m3.12 18.2 1.82-7.62q.23-.91 1.37-.97l12.89-.84q.95-.04.68.93l-1.42 5.47Z", "fill": "#cccdd4", "stroke": "#e7e7ed", "strokeWidth": ".18"})), h("filter", {"id": id + "-knick-folder-open-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.21", "dy": "0.73"}), h("feGaussianBlur", {"stdDeviation": "0.49"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"})))),
    h("g", {"filter": "url(#" + id + "-knick-folder-open-cast)"}, h("use", {"href": "#" + id + "-knick-folder-open-rear"}), h("use", {"href": "#" + id + "-knick-folder-open-window", "fill": "#565762", "transform": "translate(0 .36)"}), h("use", {"href": "#" + id + "-knick-folder-open-window", "fill": "url(#" + id + "-knick-folder-open-face)", "stroke": "url(#" + id + "-knick-folder-open-edge)", "strokeWidth": ".27", "strokeLinejoin": "round"}))
  );
}
