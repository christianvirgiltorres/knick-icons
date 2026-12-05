// Generated from icons/arrow-counterclockwise.svg
import { createElement as h, useId } from "react";

export function ArrowCounterclockwise({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-arrow-counterclockwise-window", "d": "M2.75 3.6V9.4Q2.75 10 3.17 10.43Q3.6 10.85 4.2 10.85H9.9Q10.5 10.85 10.93 10.43Q11.35 10 11.35 9.4Q11.35 8.8 10.93 8.37Q10.5 7.95 9.9 7.95H6.66Q8.95 4.78 13.27 5.81Q18.47 7.05 18.3 12.39Q18.13 17.73 12.86 18.64Q7.6 19.55 5.65 14.57Q5.43 14.01 4.88 13.77Q4.33 13.53 3.77 13.75Q3.21 13.97 2.97 14.52Q2.73 15.07 2.95 15.63Q4.18 18.76 7.11 20.41Q10.04 22.07 13.35 21.5Q16.67 20.92 18.88 18.39Q21.09 15.85 21.19 12.48Q21.3 9.12 19.26 6.45Q17.22 3.77 13.94 2.99Q10.67 2.21 7.64 3.67Q6.54 4.21 5.65 4.95V3.6Q5.65 3 5.23 2.57Q4.8 2.15 4.2 2.15Q3.6 2.15 3.17 2.57Q2.75 3 2.75 3.6Z"}), h("linearGradient", {"id": id + "-knick-arrow-counterclockwise-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-arrow-counterclockwise-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-arrow-counterclockwise-rear", "href": "#" + id + "-knick-arrow-counterclockwise-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-arrow-counterclockwise-window", "fill": "url(#" + id + "-knick-arrow-counterclockwise-face)", "stroke": "url(#" + id + "-knick-arrow-counterclockwise-rim)", "strokeWidth": ".34"})
  );
}
