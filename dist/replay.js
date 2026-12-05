// Generated from icons/replay.svg
import { createElement as h, useId } from "react";

export function Replay({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-replay-window", "d": "M4.6 4.5V6.35Q6.09 4.61 8.33 3.73Q11.44 2.51 14.63 3.5Q17.83 4.48 19.71 7.24Q21.59 10.01 21.34 13.34Q21.09 16.67 18.82 19.12Q16.54 21.57 13.24 22.07Q9.93 22.56 7.04 20.89Q4.14 19.21 2.93 16.1Q2.76 15.68 2.94 15.26Q3.13 14.84 3.55 14.68Q3.97 14.51 4.39 14.69Q4.81 14.88 4.97 15.3Q7.11 20.76 12.91 19.89Q18.71 19.02 19.15 13.17Q19.59 7.33 13.99 5.6Q8.88 4.02 6 8.1H8.2Q8.66 8.1 8.98 8.42Q9.05 8.49 9.1 8.56V8.3Q9.1 7.77 9.33 7.64Q9.58 7.49 10.1 7.8L15.35 11.2Q15.95 11.6 15.95 12Q15.95 12.4 15.35 12.8L10.1 16.2Q9.58 16.51 9.33 16.36Q9.1 16.23 9.1 15.7V9.84Q9.05 9.91 8.98 9.98Q8.66 10.3 8.2 10.3H3.5Q3.04 10.3 2.72 9.98Q2.4 9.66 2.4 9.2V4.5Q2.4 4.04 2.72 3.72Q3.04 3.4 3.5 3.4Q3.96 3.4 4.28 3.72Q4.6 4.04 4.6 4.5Z"}), h("linearGradient", {"id": id + "-knick-replay-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-replay-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-replay-rear", "href": "#" + id + "-knick-replay-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-replay-window", "fill": "url(#" + id + "-knick-replay-face)", "stroke": "url(#" + id + "-knick-replay-rim)", "strokeWidth": ".34"})
  );
}
