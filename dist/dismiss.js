// Generated from icons/dismiss.svg
import { createElement as h, useId } from "react";

export function Dismiss({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-dismiss-window", "d": "M18.01 4.79 19.21 5.99Q20.12 6.89 19.21 7.8L16 11.02Q15.05 11.96 16 12.91L19.21 16.13Q20.12 17.03 19.21 17.94L18.01 19.14Q17.11 20.05 16.2 19.14L12.98 15.92Q12.04 14.98 11.09 15.92L7.87 19.14Q6.97 20.05 6.06 19.14L4.86 17.94Q3.95 17.03 4.86 16.13L8.08 12.91Q9.02 11.96 8.08 11.02L4.86 7.8Q3.95 6.89 4.86 5.99L6.06 4.79Q6.97 3.88 7.87 4.79L11.09 8Q12.04 8.95 12.98 8L16.2 4.79Q17.11 3.88 18.01 4.79Z"}), h("linearGradient", {"id": id + "-knick-dismiss-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-dismiss-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-dismiss-rear", "href": "#" + id + "-knick-dismiss-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-dismiss-window", "fill": "url(#" + id + "-knick-dismiss-face)", "stroke": "url(#" + id + "-knick-dismiss-rim)", "strokeWidth": ".34"})
  );
}
