// Generated from icons/sort.svg
import { createElement as h, useId } from "react";

export function Sort({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-sort-window", "d": "M8.6 4V15.56L10.4 13.72Q10.8 13.31 11.38 13.3Q11.62 13.3 11.83 13.36Q11.87 12.96 12.17 12.67Q12.51 12.32 13 12.32H16.3Q16.79 12.32 17.13 12.67Q17.47 13.01 17.47 13.5Q17.47 13.99 17.13 14.33Q16.79 14.67 16.3 14.68H13Q12.9 14.68 12.8 14.66Q12.8 14.67 12.8 14.68Q12.81 15.26 12.4 15.68L8.21 19.97L8.2 19.98Q8.2 19.98 8.19 19.99Q8.18 20 8.18 20Q7.98 20.2 7.73 20.3Q7.49 20.4 7.2 20.4L7.19 20.4Q6.9 20.4 6.65 20.29Q6.41 20.19 6.2 19.98Q6.2 19.98 6.2 19.98L6.19 19.97L2 15.68Q1.59 15.26 1.6 14.68Q1.61 14.1 2.02 13.7Q2.44 13.29 3.02 13.3Q3.6 13.31 4 13.72L5.8 15.56V4Q5.8 3.42 6.21 3.01Q6.62 2.6 7.2 2.6Q7.78 2.6 8.19 3.01Q8.6 3.42 8.6 4ZM13 4.12H20.1Q20.59 4.12 20.93 4.47Q21.27 4.81 21.27 5.3Q21.27 5.79 20.93 6.13Q20.59 6.47 20.1 6.48H13Q12.51 6.47 12.17 6.13Q11.82 5.79 11.82 5.3Q11.82 4.81 12.17 4.47Q12.51 4.12 13 4.12ZM13 8.22H18.4Q18.89 8.22 19.23 8.57Q19.57 8.91 19.57 9.4Q19.57 9.89 19.23 10.23Q18.89 10.57 18.4 10.57H13Q12.51 10.57 12.17 10.23Q11.82 9.89 11.82 9.4Q11.82 8.91 12.17 8.57Q12.51 8.22 13 8.22Z"}), h("linearGradient", {"id": id + "-knick-sort-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-sort-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-sort-rear", "href": "#" + id + "-knick-sort-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-sort-window", "fill": "url(#" + id + "-knick-sort-face)", "stroke": "url(#" + id + "-knick-sort-rim)", "strokeWidth": ".34"})
  );
}
