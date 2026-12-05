// Generated from icons/saved.svg
import { createElement as h, useId } from "react";

export function Saved({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-saved-window", "d": "M5.59 4.92q0-2.16 2.22-2.16h8.38q2.22 0 2.22 2.16v15.31q0 1.38-1.22.57L12 17.28 6.81 20.8q-1.22.81-1.22-.57Z"}), h("linearGradient", {"id": id + "-knick-saved-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-saved-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-saved-rear", "href": "#" + id + "-knick-saved-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-saved-window", "fill": "url(#" + id + "-knick-saved-face)", "stroke": "url(#" + id + "-knick-saved-rim)", "strokeWidth": ".34"}),
    h("path", {"d": "m8.1 10.6 2.65 2.7 5.1-5.3", "fill": "none", "stroke": "#fafafa", "strokeWidth": "1.85", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
