// Generated from icons/arrow-sync.svg
import { createElement as h, useId } from "react";

export function ArrowSync({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-arrow-sync-window", "d": "M20.67 16.71Q17.48 21.92 11.24 21.62Q6.92 21.4 3.97 18Q3.64 17.62 3.68 17.11Q3.71 16.61 4.1 16.27Q4.48 15.94 4.99 15.98Q5.49 16.01 5.83 16.4Q8.08 19 11.36 19.18Q16.83 19.44 19.29 14.09Q19.4 13.84 19.6 13.67L19.53 12.03L16 12.61Q15.5 12.69 15.08 12.39Q14.67 12.1 14.59 11.6Q14.51 11.1 14.81 10.68Q15.1 10.27 15.6 10.19L20.5 9.39Q20.58 9.38 20.65 9.38Q21.16 9.36 21.53 9.7Q21.9 10.04 21.92 10.55L22.12 15.45Q22.14 15.96 21.8 16.33Q21.46 16.7 20.95 16.72Q20.8 16.73 20.67 16.71ZM4.32 5.05 4.36 5.85Q7.46 2.12 12.76 2.38Q17.08 2.6 20.03 6Q20.36 6.38 20.32 6.89Q20.29 7.39 19.9 7.73Q19.52 8.06 19.01 8.02Q18.51 7.99 18.17 7.6Q15.92 5 12.64 4.82Q8.01 4.6 5.54 8.39L8 7.99Q8.5 7.91 8.92 8.21Q9.33 8.5 9.41 9Q9.49 9.5 9.19 9.92Q8.9 10.33 8.4 10.41L3.5 11.21Q3.42 11.22 3.35 11.22Q2.84 11.24 2.47 10.9Q2.1 10.56 2.08 10.05L1.88 5.15Q1.86 4.64 2.2 4.27Q2.54 3.9 3.05 3.88Q3.56 3.86 3.93 4.2Q4.3 4.54 4.32 5.05Z"}), h("linearGradient", {"id": id + "-knick-arrow-sync-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-arrow-sync-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-arrow-sync-rear", "href": "#" + id + "-knick-arrow-sync-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-arrow-sync-window", "fill": "url(#" + id + "-knick-arrow-sync-face)", "stroke": "url(#" + id + "-knick-arrow-sync-rim)", "strokeWidth": ".34"})
  );
}
