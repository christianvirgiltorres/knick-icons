// Generated from icons/code.svg
import { createElement as h, useId } from "react";

export function Code({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-code-window", "d": "M15.21 4.3 11.21 20.3Q11.09 20.81 10.64 21.07Q10.2 21.34 9.7 21.21Q9.19 21.09 8.93 20.64Q8.66 20.2 8.79 19.7L12.79 3.7Q12.91 3.19 13.36 2.93Q13.8 2.66 14.3 2.79Q14.81 2.91 15.07 3.36Q15.34 3.8 15.21 4.3ZM16.99 6.01 21.99 11.01Q22.4 11.42 22.4 12Q22.4 12.58 21.99 12.99L16.99 17.99Q16.58 18.4 16 18.4Q15.42 18.4 15.01 17.99Q14.6 17.58 14.6 17Q14.6 16.42 15.01 16.01L19.02 12L15.01 7.99Q14.6 7.58 14.6 7Q14.6 6.42 15.01 6.01Q15.42 5.6 16 5.6Q16.58 5.6 16.99 6.01ZM8.99 7.99 4.98 12 8.99 16.01Q9.4 16.42 9.4 17Q9.4 17.58 8.99 17.99Q8.58 18.4 8 18.4Q7.42 18.4 7.01 17.99L2.01 12.99Q1.6 12.58 1.6 12Q1.6 11.42 2.01 11.01L7.01 6.01Q7.42 5.6 8 5.6Q8.58 5.6 8.99 6.01Q9.4 6.42 9.4 7Q9.4 7.58 8.99 7.99Z"}), h("linearGradient", {"id": id + "-knick-code-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-code-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-code-rear", "href": "#" + id + "-knick-code-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-code-window", "fill": "url(#" + id + "-knick-code-face)", "stroke": "url(#" + id + "-knick-code-rim)", "strokeWidth": ".34"})
  );
}
