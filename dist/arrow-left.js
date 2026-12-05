// Generated from icons/arrow-left.svg
import { createElement as h, useId } from "react";

export function ArrowLeft({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-arrow-left-window", "d": "M20.4 13.65H8.13L11.56 17.02Q11.79 17.25 11.92 17.56Q12.05 17.86 12.05 18.19Q12.05 18.51 11.93 18.82Q11.81 19.12 11.58 19.36Q11.35 19.59 11.04 19.72Q10.74 19.85 10.41 19.85Q10.09 19.85 9.78 19.73Q9.48 19.61 9.24 19.38L2.94 13.18Q2.71 12.95 2.58 12.64Q2.45 12.34 2.45 12.01Q2.45 11.69 2.57 11.38Q2.69 11.08 2.92 10.84Q2.93 10.83 2.94 10.82L9.24 4.62Q9.48 4.39 9.78 4.27Q10.09 4.15 10.41 4.15Q10.74 4.15 11.04 4.28Q11.35 4.41 11.58 4.64Q11.81 4.88 11.93 5.18Q12.05 5.49 12.05 5.81Q12.05 6.14 11.92 6.44Q11.79 6.75 11.56 6.98L8.13 10.35H20.4Q20.73 10.35 21.03 10.48Q21.33 10.6 21.57 10.83Q21.8 11.07 21.92 11.37Q22.05 11.67 22.05 12Q22.05 12.33 21.92 12.63Q21.8 12.93 21.57 13.17Q21.33 13.4 21.03 13.52Q20.73 13.65 20.4 13.65Z"}), h("linearGradient", {"id": id + "-knick-arrow-left-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-arrow-left-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-arrow-left-rear", "href": "#" + id + "-knick-arrow-left-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-arrow-left-window", "fill": "url(#" + id + "-knick-arrow-left-face)", "stroke": "url(#" + id + "-knick-arrow-left-rim)", "strokeWidth": ".34"})
  );
}
