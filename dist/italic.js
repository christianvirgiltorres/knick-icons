// Generated from icons/italic.svg
import { createElement as h, useId } from "react";

export function Italic({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-italic-window", "d": "M10 3.1H18Q18.58 3.1 18.99 3.51Q19.4 3.92 19.4 4.5Q19.4 5.08 18.99 5.49Q18.58 5.9 18 5.9H15.76L11.23 18.1H14Q14.58 18.1 14.99 18.51Q15.4 18.92 15.4 19.5Q15.4 20.08 14.99 20.49Q14.58 20.9 14 20.9H6Q5.42 20.9 5.01 20.49Q4.6 20.08 4.6 19.5Q4.6 18.92 5.01 18.51Q5.42 18.1 6 18.1H8.24L12.77 5.9H10Q9.42 5.9 9.01 5.49Q8.6 5.08 8.6 4.5Q8.6 3.92 9.01 3.51Q9.42 3.1 10 3.1Z"}), h("linearGradient", {"id": id + "-knick-italic-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-italic-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-italic-rear", "href": "#" + id + "-knick-italic-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-italic-window", "fill": "url(#" + id + "-knick-italic-face)", "stroke": "url(#" + id + "-knick-italic-rim)", "strokeWidth": ".34"})
  );
}
