// Generated from icons/rewind.svg
import { createElement as h, useId } from "react";

export function Rewind({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-rewind-window", "d": "M21.9 6.3Q21.9 5.51 21.57 5.33Q21.23 5.15 20.55 5.6L12.8 10.85Q12.08 11.38 12.08 11.9Q12.07 12.42 12.8 12.95L20.55 18.2Q21.23 18.65 21.57 18.47Q21.9 18.29 21.9 17.5ZM11.3 6.3Q11.3 5.51 10.97 5.33Q10.63 5.15 9.95 5.6L2.2 10.85Q1.48 11.38 1.48 11.9Q1.48 12.42 2.2 12.95L9.95 18.2Q10.63 18.65 10.97 18.47Q11.3 18.29 11.3 17.5Z"}), h("linearGradient", {"id": id + "-knick-rewind-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-rewind-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-rewind-rear", "href": "#" + id + "-knick-rewind-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-rewind-window", "fill": "url(#" + id + "-knick-rewind-face)", "stroke": "url(#" + id + "-knick-rewind-rim)", "strokeWidth": ".34"})
  );
}
