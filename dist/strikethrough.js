// Generated from icons/strikethrough.svg
import { createElement as h, useId } from "react";

export function Strikethrough({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-strikethrough-window", "d": "M16.43 6.94Q15.04 4.63 11.07 5.01Q9.41 5.16 8.45 5.86Q7.67 6.43 7.74 7.18Q7.75 7.19 7.75 7.21Q7.84 8.46 12.28 10.35Q12.52 10.45 12.75 10.55H21Q21.52 10.55 21.88 10.92Q22.25 11.28 22.25 11.8Q22.25 12.32 21.88 12.68Q21.52 13.05 21 13.05H17Q18.42 14.25 18.72 15.51Q18.72 15.53 18.72 15.55Q19.22 17.97 17.48 19.7Q16.03 21.13 13.55 21.56Q7.93 22.52 4.56 18.62Q4.22 18.23 4.25 17.71Q4.29 17.19 4.68 16.86Q5.07 16.52 5.59 16.55Q6.11 16.59 6.44 16.98Q8.9 19.81 13.13 19.09Q14.83 18.8 15.71 17.93Q16.49 17.15 16.28 16.07Q15.94 14.76 12.21 13.05H3Q2.48 13.05 2.12 12.68Q1.75 12.32 1.75 11.8Q1.75 11.28 2.12 10.92Q2.48 10.55 3 10.55H7.44Q5.39 9.03 5.25 7.41Q5.05 5.24 6.98 3.84Q8.49 2.74 10.83 2.52Q16.37 1.99 18.57 5.66Q18.84 6.1 18.71 6.6Q18.59 7.11 18.14 7.37Q17.7 7.64 17.2 7.51Q16.69 7.39 16.43 6.94Z"}), h("linearGradient", {"id": id + "-knick-strikethrough-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-strikethrough-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-strikethrough-rear", "href": "#" + id + "-knick-strikethrough-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-strikethrough-window", "fill": "url(#" + id + "-knick-strikethrough-face)", "stroke": "url(#" + id + "-knick-strikethrough-rim)", "strokeWidth": ".34"})
  );
}
