// Generated from icons/airplane.svg
import { createElement as h, useId } from "react";

export function Airplane({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-airplane-window", "d": "M11.02 3.83q.98-2.66 1.96 0l.85 5.62 7.08 4.73q.72.49.44 1.28l-.38 1.06-7.31-2.09-.51 4.43 2.24 1.62v1.02L12 20.43l-3.39 1.07v-1.02l2.24-1.62-.51-4.43-7.31 2.09-.38-1.06q-.28-.79.44-1.28l7.08-4.73Z"}), h("linearGradient", {"id": id + "-knick-airplane-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-airplane-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-airplane-rear", "href": "#" + id + "-knick-airplane-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-airplane-window", "fill": "url(#" + id + "-knick-airplane-face)", "stroke": "url(#" + id + "-knick-airplane-rim)", "strokeWidth": ".34"})
  );
}
