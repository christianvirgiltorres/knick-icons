// Generated from icons/underline.svg
import { createElement as h, useId } from "react";

export function Underline({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-underline-window", "d": "M7.4 4.5V10.5Q7.4 12.41 8.75 13.75Q10.09 15.1 12 15.1Q13.91 15.1 15.25 13.75Q16.6 12.41 16.6 10.5V4.5Q16.6 3.92 17.01 3.51Q17.42 3.1 18 3.1Q18.58 3.1 18.99 3.51Q19.4 3.92 19.4 4.5V10.5Q19.4 13.57 17.23 15.73Q15.07 17.9 12 17.9Q8.93 17.9 6.77 15.73Q4.6 13.57 4.6 10.5V4.5Q4.6 3.92 5.01 3.51Q5.42 3.1 6 3.1Q6.58 3.1 6.99 3.51Q7.4 3.92 7.4 4.5ZM4.7 18.8H19.3Q19.8 18.8 20.15 19.15Q20.5 19.5 20.5 20Q20.5 20.5 20.15 20.85Q19.8 21.2 19.3 21.2H4.7Q4.2 21.2 3.85 20.85Q3.5 20.5 3.5 20Q3.5 19.5 3.85 19.15Q4.2 18.8 4.7 18.8Z"}), h("linearGradient", {"id": id + "-knick-underline-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-underline-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-underline-rear", "href": "#" + id + "-knick-underline-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-underline-window", "fill": "url(#" + id + "-knick-underline-face)", "stroke": "url(#" + id + "-knick-underline-rim)", "strokeWidth": ".34"})
  );
}
