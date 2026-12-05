// Generated from icons/power.svg
import { createElement as h, useId } from "react";

export function Power({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-power-window", "d": "M8.36 6.78Q4.1 9.51 5.52 14.36Q6.94 19.21 12 19.21Q17.06 19.21 18.48 14.36Q19.9 9.51 15.64 6.78Q15.16 6.47 15.03 5.9Q14.91 5.33 15.22 4.84Q15.53 4.36 16.1 4.23Q16.67 4.11 17.16 4.42Q23.18 8.28 21.16 15.15Q19.15 22.01 12 22.01Q4.85 22.01 2.84 15.15Q0.82 8.28 6.84 4.42Q7.33 4.11 7.9 4.23Q8.47 4.36 8.78 4.84Q9.09 5.33 8.97 5.9Q8.84 6.47 8.36 6.78ZM13.45 3V11.3Q13.45 11.9 13.03 12.33Q12.6 12.75 12 12.75Q11.4 12.75 10.97 12.33Q10.55 11.9 10.55 11.3V3Q10.55 2.4 10.97 1.97Q11.4 1.55 12 1.55Q12.6 1.55 13.03 1.97Q13.45 2.4 13.45 3Z"}), h("linearGradient", {"id": id + "-knick-power-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-power-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-power-rear", "href": "#" + id + "-knick-power-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-power-window", "fill": "url(#" + id + "-knick-power-face)", "stroke": "url(#" + id + "-knick-power-rim)", "strokeWidth": ".34"})
  );
}
