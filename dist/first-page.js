// Generated from icons/first-page.svg
import { createElement as h, useId } from "react";

export function FirstPage({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-first-page-window", "d": "M18.68 6.71 13.23 12 18.68 17.29Q19.14 17.73 19.15 18.38Q19.16 19.02 18.71 19.48Q18.27 19.94 17.62 19.95Q16.98 19.96 16.52 19.51L9.92 13.11Q9.9 13.1 9.89 13.08Q9.44 12.62 9.45 11.98Q9.46 11.33 9.92 10.89L16.52 4.49Q16.98 4.04 17.62 4.05Q18.27 4.06 18.71 4.52Q19.16 4.98 19.15 5.62Q19.14 6.27 18.68 6.71ZM7.55 5.5V18.5Q7.55 19.14 7.1 19.6Q6.64 20.05 6 20.05Q5.36 20.05 4.9 19.6Q4.45 19.14 4.45 18.5V5.5Q4.45 4.86 4.9 4.4Q5.36 3.95 6 3.95Q6.64 3.95 7.1 4.4Q7.55 4.86 7.55 5.5Z"}), h("linearGradient", {"id": id + "-knick-first-page-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-first-page-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-first-page-rear", "href": "#" + id + "-knick-first-page-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-first-page-window", "fill": "url(#" + id + "-knick-first-page-face)", "stroke": "url(#" + id + "-knick-first-page-rim)", "strokeWidth": ".34"})
  );
}
