// Generated from icons/grid.svg
import { createElement as h, useId } from "react";

export function Grid({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-grid-window", "d": "M4.9 2.8H8.4Q10.5 2.8 10.5 4.9V8.4Q10.5 10.5 8.4 10.5H4.9Q2.8 10.5 2.8 8.4V4.9Q2.8 2.8 4.9 2.8ZM15.5 2.8H19Q21.1 2.8 21.1 4.9V8.4Q21.1 10.5 19 10.5H15.5Q13.4 10.5 13.4 8.4V4.9Q13.4 2.8 15.5 2.8ZM4.9 13.4H8.4Q10.5 13.4 10.5 15.5V19Q10.5 21.1 8.4 21.1H4.9Q2.8 21.1 2.8 19V15.5Q2.8 13.4 4.9 13.4ZM15.5 13.4H19Q21.1 13.4 21.1 15.5V19Q21.1 21.1 19 21.1H15.5Q13.4 21.1 13.4 19V15.5Q13.4 13.4 15.5 13.4Z"}), h("linearGradient", {"id": id + "-knick-grid-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-grid-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-grid-rear", "href": "#" + id + "-knick-grid-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-grid-window", "fill": "url(#" + id + "-knick-grid-face)", "stroke": "url(#" + id + "-knick-grid-rim)", "strokeWidth": ".34"})
  );
}
