// Generated from icons/messages.svg
import { createElement as h, useId } from "react";

export function Messages({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-messages-face", "x1": ".18", "y1": "0", "x2": ".73", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#d8d8df"}), h("stop", {"offset": ".28", "stopColor": "#c6c6cf"}), h("stop", {"offset": ".73", "stopColor": "#a8a9b3"}), h("stop", {"offset": "1", "stopColor": "#91929e"})), h("linearGradient", {"id": id + "-knick-messages-graphite", "x1": ".18", "y1": "0", "x2": ".73", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#9899a4"}), h("stop", {"offset": ".36", "stopColor": "#747480"}), h("stop", {"offset": "1", "stopColor": "#4e4f5a"})), h("linearGradient", {"id": id + "-knick-messages-edge", "x1": ".18", "y1": "0", "x2": ".73", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#f3f3f7"}), h("stop", {"offset": ".38", "stopColor": "#d3d3db"}), h("stop", {"offset": "1", "stopColor": "#767782"})), h("path", {"id": id + "-knick-messages-window", "d": "M4.87 8.58h9.53q2.35 0 2.35 2.36v5.43q0 2.29-2.38 2.29H8.3l-3.53 2.63q-.6.44-.58-.35l.13-2.4q-2.32-.26-2.32-2.4v-5.06q0-2.5 2.87-2.5Z"}), h("g", {"id": id + "-knick-messages-rear"}, h("path", {"d": "M9.41 3.31h9.66q2.7 0 2.7 2.68v5.39q0 1.93-1.67 2.46l.21 2.13q.09.78-.61.35l-3.39-2.21H9.52q-2.71 0-2.71-2.66V6.01q0-2.70 2.60-2.70Z", "fill": "url(#" + id + "-knick-messages-graphite)", "stroke": "url(#" + id + "-knick-messages-edge)", "strokeWidth": ".27"})), h("filter", {"id": id + "-knick-messages-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.11", "dy": "0.39"}), h("feGaussianBlur", {"stdDeviation": "0.24"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"})))),
    h("g", {"filter": "url(#" + id + "-knick-messages-cast)"}, h("use", {"href": "#" + id + "-knick-messages-rear"}), h("use", {"href": "#" + id + "-knick-messages-window", "fill": "#555560", "transform": "translate(.09 .34)"}), h("use", {"href": "#" + id + "-knick-messages-window", "fill": "url(#" + id + "-knick-messages-face)", "stroke": "url(#" + id + "-knick-messages-edge)", "strokeWidth": ".27", "strokeLinejoin": "round"}), h("path", {"d": "M5.72 12.1h7.01m-7.01 2.82h4.11", "fill": "none", "stroke": "#73747f", "strokeWidth": "1.06", "strokeLinecap": "round"}))
  );
}
