// Generated from icons/chevron-down.svg
import { createElement as h, useId } from "react";

export function ChevronDown({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-chevron-down-window", "d": "M19.79 10.19 13.29 16.69Q13.03 16.95 12.7 17.09Q12.36 17.22 12 17.22Q11.64 17.22 11.3 17.09Q10.97 16.95 10.71 16.69L4.21 10.19Q3.95 9.93 3.81 9.6Q3.68 9.26 3.68 8.9Q3.68 8.54 3.81 8.2Q3.95 7.87 4.21 7.61Q4.47 7.35 4.8 7.21Q5.14 7.07 5.5 7.07Q5.86 7.07 6.2 7.21Q6.53 7.35 6.79 7.61L12 12.82L17.21 7.61Q17.47 7.35 17.8 7.21Q18.14 7.07 18.5 7.07Q18.86 7.07 19.2 7.21Q19.53 7.35 19.79 7.61Q20.05 7.87 20.19 8.2Q20.33 8.54 20.33 8.9Q20.33 9.26 20.19 9.6Q20.05 9.93 19.79 10.19Z"}), h("linearGradient", {"id": id + "-knick-chevron-down-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-chevron-down-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-chevron-down-rear", "href": "#" + id + "-knick-chevron-down-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-chevron-down-window", "fill": "url(#" + id + "-knick-chevron-down-face)", "stroke": "url(#" + id + "-knick-chevron-down-rim)", "strokeWidth": ".34"})
  );
}
