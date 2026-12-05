// Generated from icons/link.svg
import { createElement as h, useId } from "react";

export function Link({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-link-window", "d": "M8.9 7.13Q8.99 6.93 9.16 6.76L12.16 3.76Q13.87 2.05 16.28 2.05Q18.69 2.05 20.4 3.76Q22.11 5.47 22.11 7.88Q22.11 10.29 20.4 12L15.9 16.5Q15.57 16.84 15.1 16.87Q15.01 17.07 14.84 17.24L11.84 20.24Q10.13 21.95 7.72 21.95Q5.31 21.95 3.6 20.24Q1.89 18.53 1.89 16.12Q1.89 13.71 3.6 12L8.1 7.5Q8.43 7.16 8.9 7.13ZM9.9 9.3 5.4 13.8Q3.08 16.12 5.4 18.44Q7.72 20.76 10.04 18.44L13.04 15.44Q13.37 15.1 13.84 15.07Q13.93 14.87 14.1 14.7L18.6 10.2Q20.92 7.88 18.6 5.56Q16.28 3.24 13.96 5.56L10.96 8.56Q10.63 8.9 10.16 8.93Q10.07 9.13 9.9 9.3ZM8.25 14.15 14.15 8.25Q14.48 7.92 14.95 7.92Q15.42 7.92 15.75 8.25Q16.07 8.58 16.07 9.05Q16.07 9.52 15.75 9.85L9.85 15.75Q9.52 16.07 9.05 16.07Q8.58 16.07 8.25 15.75Q7.92 15.42 7.92 14.95Q7.92 14.48 8.25 14.15Z"}), h("linearGradient", {"id": id + "-knick-link-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-link-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-link-rear", "href": "#" + id + "-knick-link-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-link-window", "fill": "url(#" + id + "-knick-link-face)", "stroke": "url(#" + id + "-knick-link-rim)", "strokeWidth": ".34"})
  );
}
