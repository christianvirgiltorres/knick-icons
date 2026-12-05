// Generated from icons/chevron-up.svg
import { createElement as h, useId } from "react";

export function ChevronUp({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-chevron-up-window", "d": "M4.21 13.81 10.71 7.31Q10.97 7.05 11.3 6.91Q11.64 6.78 12 6.78Q12.36 6.78 12.7 6.91Q13.03 7.05 13.29 7.31L19.79 13.81Q20.05 14.07 20.19 14.4Q20.32 14.74 20.32 15.1Q20.32 15.46 20.19 15.8Q20.05 16.13 19.79 16.39Q19.53 16.65 19.2 16.79Q18.86 16.93 18.5 16.93Q18.14 16.93 17.8 16.79Q17.47 16.65 17.21 16.39L12 11.18L6.79 16.39Q6.53 16.65 6.2 16.79Q5.86 16.93 5.5 16.93Q5.14 16.93 4.8 16.79Q4.47 16.65 4.21 16.39Q3.95 16.13 3.81 15.8Q3.67 15.46 3.67 15.1Q3.67 14.74 3.81 14.4Q3.95 14.07 4.21 13.81Z"}), h("linearGradient", {"id": id + "-knick-chevron-up-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-chevron-up-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-chevron-up-rear", "href": "#" + id + "-knick-chevron-up-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-chevron-up-window", "fill": "url(#" + id + "-knick-chevron-up-face)", "stroke": "url(#" + id + "-knick-chevron-up-rim)", "strokeWidth": ".34"})
  );
}
