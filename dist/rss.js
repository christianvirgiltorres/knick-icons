// Generated from icons/rss.svg
import { createElement as h, useId } from "react";

export function Rss({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-rss-window", "d": "M4.1 2.67Q11.23 2.67 16.28 7.72Q21.32 12.77 21.32 19.9Q21.32 20.49 20.91 20.91Q20.49 21.32 19.9 21.32Q19.31 21.32 18.89 20.91Q18.47 20.49 18.47 19.9Q18.47 13.95 14.26 9.74Q10.05 5.52 4.1 5.52Q3.51 5.52 3.09 5.11Q2.67 4.69 2.67 4.1Q2.67 3.51 3.09 3.09Q3.51 2.67 4.1 2.67ZM4.3 9.07Q8.7 9.07 11.81 12.19Q14.93 15.3 14.93 19.7Q14.92 20.29 14.51 20.71Q14.09 21.12 13.5 21.12Q12.91 21.12 12.49 20.71Q12.07 20.29 12.07 19.7Q12.07 16.48 9.8 14.2Q7.52 11.93 4.3 11.93Q3.71 11.92 3.29 11.51Q2.88 11.09 2.88 10.5Q2.88 9.91 3.29 9.49Q3.71 9.07 4.3 9.07ZM5.2 16.6H5.21Q5.59 16.6 5.94 16.74Q6.29 16.89 6.55 17.16Q6.82 17.42 6.97 17.77Q7.11 18.12 7.11 18.5Q7.11 18.88 6.97 19.23Q6.82 19.58 6.55 19.84Q6.29 20.11 5.94 20.26Q5.59 20.4 5.21 20.4H5.2Q4.82 20.4 4.47 20.26Q4.12 20.11 3.86 19.84Q3.59 19.58 3.44 19.23Q3.3 18.88 3.3 18.5Q3.3 18.12 3.44 17.77Q3.59 17.42 3.86 17.16Q4.12 16.89 4.47 16.74Q4.82 16.6 5.2 16.6Z"}), h("linearGradient", {"id": id + "-knick-rss-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-rss-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-rss-rear", "href": "#" + id + "-knick-rss-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-rss-window", "fill": "url(#" + id + "-knick-rss-face)", "stroke": "url(#" + id + "-knick-rss-rim)", "strokeWidth": ".34"})
  );
}
