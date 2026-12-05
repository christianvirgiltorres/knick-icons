// Generated from icons/heading.svg
import { createElement as h, useId } from "react";

export function Heading({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-heading-window", "d": "M5.9 5V10.6H12.6V5Q12.6 4.42 13.01 4.01Q13.42 3.6 14 3.6Q14.58 3.6 14.99 4.01Q15.4 4.42 15.4 5V19Q15.4 19.58 14.99 19.99Q14.58 20.4 14 20.4Q13.42 20.4 13.01 19.99Q12.6 19.58 12.6 19V13.4H5.9V19Q5.9 19.58 5.49 19.99Q5.08 20.4 4.5 20.4Q3.92 20.4 3.51 19.99Q3.1 19.58 3.1 19V5Q3.1 4.42 3.51 4.01Q3.92 3.6 4.5 3.6Q5.08 3.6 5.49 4.01Q5.9 4.42 5.9 5ZM16.87 11.96 19.27 10.16Q19.62 9.9 20.05 9.96Q20.48 10.02 20.74 10.37Q20.95 10.65 20.95 11V19Q20.95 19.43 20.64 19.74Q20.33 20.05 19.9 20.05Q19.47 20.05 19.16 19.74Q18.85 19.43 18.85 19V13.1L18.13 13.64Q17.78 13.9 17.35 13.84Q16.92 13.78 16.66 13.43Q16.4 13.08 16.46 12.65Q16.52 12.22 16.87 11.96Z"}), h("linearGradient", {"id": id + "-knick-heading-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-heading-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-heading-rear", "href": "#" + id + "-knick-heading-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-heading-window", "fill": "url(#" + id + "-knick-heading-face)", "stroke": "url(#" + id + "-knick-heading-rim)", "strokeWidth": ".34"})
  );
}
