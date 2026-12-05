// Generated from icons/add.svg
import { createElement as h, useId } from "react";

export function Add({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-add-window", "d": "M11.15 2.65h1.7q1.28 0 1.28 1.28v4.55q0 1.34 1.34 1.34h4.55q1.28 0 1.28 1.28v1.7q0 1.28-1.28 1.28h-4.55q-1.34 0-1.34 1.34v4.55q0 1.28-1.28 1.28h-1.7q-1.28 0-1.28-1.28v-4.55q0-1.34-1.34-1.34H3.98q-1.28 0-1.28-1.28v-1.7q0-1.28 1.28-1.28h4.55q1.34 0 1.34-1.34V3.93q0-1.28 1.28-1.28Z"}), h("linearGradient", {"id": id + "-knick-add-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-add-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-add-rear", "href": "#" + id + "-knick-add-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-add-window", "fill": "url(#" + id + "-knick-add-face)", "stroke": "url(#" + id + "-knick-add-rim)", "strokeWidth": ".34"})
  );
}
