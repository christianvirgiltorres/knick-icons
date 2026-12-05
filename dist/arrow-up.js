// Generated from icons/arrow-up.svg
import { createElement as h, useId } from "react";

export function ArrowUp({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-arrow-up-window", "d": "M10.35 20.4V8.13L6.98 11.56Q6.75 11.79 6.44 11.92Q6.14 12.05 5.81 12.05Q5.49 12.05 5.18 11.93Q4.88 11.81 4.64 11.58Q4.41 11.35 4.28 11.04Q4.15 10.74 4.15 10.41Q4.15 10.09 4.27 9.78Q4.39 9.48 4.62 9.24L10.82 2.94Q11.05 2.71 11.36 2.58Q11.66 2.45 11.99 2.45Q12.31 2.45 12.62 2.57Q12.92 2.69 13.16 2.92Q13.17 2.93 13.18 2.94L19.38 9.24Q19.61 9.48 19.73 9.78Q19.85 10.09 19.85 10.41Q19.85 10.74 19.72 11.04Q19.59 11.35 19.36 11.58Q19.12 11.81 18.82 11.93Q18.51 12.05 18.19 12.05Q17.86 12.05 17.56 11.92Q17.25 11.79 17.02 11.56L13.65 8.13V20.4Q13.65 20.73 13.52 21.03Q13.4 21.33 13.17 21.57Q12.93 21.8 12.63 21.92Q12.33 22.05 12 22.05Q11.67 22.05 11.37 21.92Q11.07 21.8 10.83 21.57Q10.6 21.33 10.48 21.03Q10.35 20.73 10.35 20.4Z"}), h("linearGradient", {"id": id + "-knick-arrow-up-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-arrow-up-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-arrow-up-rear", "href": "#" + id + "-knick-arrow-up-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-arrow-up-window", "fill": "url(#" + id + "-knick-arrow-up-face)", "stroke": "url(#" + id + "-knick-arrow-up-rim)", "strokeWidth": ".34"})
  );
}
