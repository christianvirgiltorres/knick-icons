// Generated from icons/arrow-down.svg
import { createElement as h, useId } from "react";

export function ArrowDown({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-arrow-down-window", "d": "M13.65 3.6V15.87L17.02 12.44Q17.25 12.21 17.56 12.08Q17.86 11.95 18.19 11.95Q18.51 11.95 18.82 12.07Q19.12 12.19 19.36 12.42Q19.59 12.65 19.72 12.96Q19.85 13.26 19.85 13.59Q19.85 13.91 19.73 14.22Q19.61 14.52 19.38 14.76L13.18 21.06Q12.95 21.29 12.64 21.42Q12.34 21.55 12.01 21.55Q11.69 21.55 11.38 21.43Q11.08 21.31 10.84 21.08Q10.83 21.07 10.82 21.06L4.62 14.76Q4.39 14.52 4.27 14.22Q4.15 13.91 4.15 13.59Q4.15 13.26 4.28 12.96Q4.41 12.65 4.64 12.42Q4.88 12.19 5.18 12.07Q5.49 11.95 5.81 11.95Q6.14 11.95 6.44 12.08Q6.75 12.21 6.98 12.44L10.35 15.87V3.6Q10.35 3.27 10.48 2.97Q10.6 2.67 10.83 2.43Q11.07 2.2 11.37 2.08Q11.67 1.95 12 1.95Q12.33 1.95 12.63 2.08Q12.93 2.2 13.17 2.43Q13.4 2.67 13.52 2.97Q13.65 3.27 13.65 3.6Z"}), h("linearGradient", {"id": id + "-knick-arrow-down-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-arrow-down-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-arrow-down-rear", "href": "#" + id + "-knick-arrow-down-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-arrow-down-window", "fill": "url(#" + id + "-knick-arrow-down-face)", "stroke": "url(#" + id + "-knick-arrow-down-rim)", "strokeWidth": ".34"})
  );
}
