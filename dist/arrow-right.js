// Generated from icons/arrow-right.svg
import { createElement as h, useId } from "react";

export function ArrowRight({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-arrow-right-window", "d": "M3.6 10.35H15.87L12.44 6.98Q12.21 6.75 12.08 6.44Q11.95 6.14 11.95 5.81Q11.95 5.49 12.07 5.18Q12.19 4.88 12.42 4.64Q12.65 4.41 12.96 4.28Q13.26 4.15 13.59 4.15Q13.91 4.15 14.22 4.27Q14.52 4.39 14.76 4.62L21.06 10.82Q21.29 11.05 21.42 11.36Q21.55 11.66 21.55 11.99Q21.55 12.31 21.43 12.62Q21.31 12.92 21.08 13.16Q21.07 13.17 21.06 13.18L14.76 19.38Q14.52 19.61 14.22 19.73Q13.91 19.85 13.59 19.85Q13.26 19.85 12.96 19.72Q12.65 19.59 12.42 19.36Q12.19 19.12 12.07 18.82Q11.95 18.51 11.95 18.19Q11.95 17.86 12.08 17.56Q12.21 17.25 12.44 17.02L15.87 13.65H3.6Q3.27 13.65 2.97 13.52Q2.67 13.4 2.43 13.17Q2.2 12.93 2.08 12.63Q1.95 12.33 1.95 12Q1.95 11.67 2.08 11.37Q2.2 11.07 2.43 10.83Q2.67 10.6 2.97 10.48Q3.27 10.35 3.6 10.35Z"}), h("linearGradient", {"id": id + "-knick-arrow-right-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-arrow-right-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-arrow-right-rear", "href": "#" + id + "-knick-arrow-right-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-arrow-right-window", "fill": "url(#" + id + "-knick-arrow-right-face)", "stroke": "url(#" + id + "-knick-arrow-right-rim)", "strokeWidth": ".34"})
  );
}
