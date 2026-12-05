// Generated from icons/last-page.svg
import { createElement as h, useId } from "react";

export function LastPage({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-last-page-window", "d": "M5.32 6.71 10.77 12 5.32 17.29Q4.86 17.73 4.85 18.38Q4.84 19.02 5.29 19.48Q5.73 19.94 6.38 19.95Q7.02 19.96 7.48 19.51L14.08 13.11Q14.1 13.1 14.11 13.08Q14.56 12.62 14.55 11.98Q14.54 11.33 14.08 10.89L7.48 4.49Q7.02 4.04 6.38 4.05Q5.73 4.06 5.29 4.52Q4.84 4.98 4.85 5.62Q4.86 6.27 5.32 6.71ZM16.45 5.5V18.5Q16.45 19.14 16.9 19.6Q17.36 20.05 18 20.05Q18.64 20.05 19.1 19.6Q19.55 19.14 19.55 18.5V5.5Q19.55 4.86 19.1 4.4Q18.64 3.95 18 3.95Q17.36 3.95 16.9 4.4Q16.45 4.86 16.45 5.5Z"}), h("linearGradient", {"id": id + "-knick-last-page-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-last-page-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-last-page-rear", "href": "#" + id + "-knick-last-page-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-last-page-window", "fill": "url(#" + id + "-knick-last-page-face)", "stroke": "url(#" + id + "-knick-last-page-rim)", "strokeWidth": ".34"})
  );
}
