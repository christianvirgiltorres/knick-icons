// Generated from icons/chevron-left.svg
import { createElement as h, useId } from "react";

export function ChevronLeft({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-chevron-left-window", "d": "M13.81 19.79 7.31 13.29Q7.05 13.03 6.91 12.7Q6.78 12.36 6.78 12Q6.78 11.64 6.91 11.3Q7.05 10.97 7.31 10.71L13.81 4.21Q14.07 3.95 14.4 3.81Q14.74 3.68 15.1 3.68Q15.46 3.68 15.8 3.81Q16.13 3.95 16.39 4.21Q16.65 4.47 16.79 4.8Q16.93 5.14 16.93 5.5Q16.93 5.86 16.79 6.2Q16.65 6.53 16.39 6.79L11.18 12L16.39 17.21Q16.65 17.47 16.79 17.8Q16.93 18.14 16.93 18.5Q16.93 18.86 16.79 19.2Q16.65 19.53 16.39 19.79Q16.13 20.05 15.8 20.19Q15.46 20.33 15.1 20.33Q14.74 20.33 14.4 20.19Q14.07 20.05 13.81 19.79Z"}), h("linearGradient", {"id": id + "-knick-chevron-left-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-chevron-left-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-chevron-left-rear", "href": "#" + id + "-knick-chevron-left-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-chevron-left-window", "fill": "url(#" + id + "-knick-chevron-left-face)", "stroke": "url(#" + id + "-knick-chevron-left-rim)", "strokeWidth": ".34"})
  );
}
