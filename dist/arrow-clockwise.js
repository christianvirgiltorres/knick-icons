// Generated from icons/arrow-clockwise.svg
import { createElement as h, useId } from "react";

export function ArrowClockwise({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-arrow-clockwise-window", "d": "M21.25 3.6V9.4Q21.25 10 20.83 10.43Q20.4 10.85 19.8 10.85H14.1Q13.5 10.85 13.07 10.43Q12.65 10 12.65 9.4Q12.65 8.8 13.07 8.37Q13.5 7.95 14.1 7.95H17.34Q15.05 4.78 10.73 5.81Q5.53 7.05 5.7 12.39Q5.87 17.73 11.14 18.64Q16.4 19.55 18.35 14.57Q18.57 14.01 19.12 13.77Q19.67 13.53 20.23 13.75Q20.79 13.97 21.03 14.52Q21.27 15.07 21.05 15.63Q19.82 18.76 16.89 20.41Q13.96 22.07 10.65 21.5Q7.33 20.92 5.12 18.39Q2.91 15.85 2.81 12.48Q2.7 9.12 4.74 6.45Q6.78 3.77 10.06 2.99Q13.33 2.21 16.36 3.67Q17.46 4.21 18.35 4.95V3.6Q18.35 3 18.77 2.57Q19.2 2.15 19.8 2.15Q20.4 2.15 20.83 2.57Q21.25 3 21.25 3.6Z"}), h("linearGradient", {"id": id + "-knick-arrow-clockwise-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-arrow-clockwise-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-arrow-clockwise-rear", "href": "#" + id + "-knick-arrow-clockwise-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-arrow-clockwise-window", "fill": "url(#" + id + "-knick-arrow-clockwise-face)", "stroke": "url(#" + id + "-knick-arrow-clockwise-rim)", "strokeWidth": ".34"})
  );
}
