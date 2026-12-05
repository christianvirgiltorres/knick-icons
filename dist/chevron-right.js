// Generated from icons/chevron-right.svg
import { createElement as h, useId } from "react";

export function ChevronRight({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-chevron-right-window", "d": "M10.19 4.21 16.69 10.71Q16.95 10.97 17.09 11.3Q17.22 11.64 17.22 12Q17.22 12.36 17.09 12.7Q16.95 13.03 16.69 13.29L10.19 19.79Q9.93 20.05 9.6 20.19Q9.26 20.32 8.9 20.32Q8.54 20.32 8.2 20.19Q7.87 20.05 7.61 19.79Q7.35 19.53 7.21 19.2Q7.07 18.86 7.07 18.5Q7.07 18.14 7.21 17.8Q7.35 17.47 7.61 17.21L12.82 12L7.61 6.79Q7.35 6.53 7.21 6.2Q7.07 5.86 7.07 5.5Q7.07 5.14 7.21 4.8Q7.35 4.47 7.61 4.21Q7.87 3.95 8.2 3.81Q8.54 3.67 8.9 3.67Q9.26 3.67 9.6 3.81Q9.93 3.95 10.19 4.21Z"}), h("linearGradient", {"id": id + "-knick-chevron-right-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-chevron-right-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-chevron-right-rear", "href": "#" + id + "-knick-chevron-right-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-chevron-right-window", "fill": "url(#" + id + "-knick-chevron-right-face)", "stroke": "url(#" + id + "-knick-chevron-right-rim)", "strokeWidth": ".34"})
  );
}
