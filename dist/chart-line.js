// Generated from icons/chart-line.svg
import { createElement as h, useId } from "react";

export function ChartLine({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-chart-line-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-chart-line-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-chart-line-window", "d": "M4.07 3.65V19.48H20.8Q21.16 19.48 21.42 19.73Q21.67 19.99 21.67 20.35Q21.67 20.71 21.42 20.97Q21.16 21.22 20.8 21.23H3.2Q2.84 21.22 2.58 20.97Q2.32 20.71 2.33 20.35V3.65Q2.32 3.29 2.58 3.03Q2.84 2.78 3.2 2.78Q3.56 2.78 3.82 3.03Q4.07 3.29 4.07 3.65Z"}), h("g", {"id": id + "-knick-chart-line-rear"}, h("path", {"d": "M4.07 3.65V19.48H20.8Q21.16 19.48 21.42 19.73Q21.67 19.99 21.67 20.35Q21.67 20.71 21.42 20.97Q21.16 21.22 20.8 21.23H3.2Q2.84 21.22 2.58 20.97Q2.32 20.71 2.33 20.35V3.65Q2.32 3.29 2.58 3.03Q2.84 2.78 3.2 2.78Q3.56 2.78 3.82 3.03Q4.07 3.29 4.07 3.65Z", "fill": "url(#" + id + "-knick-chart-line-smoke)"}), h("path", {"d": "M5.42 14.41 9.57 9.66Q9.8 9.39 10.16 9.34Q10.52 9.28 10.82 9.48L13.58 11.23L18.88 5.48Q19.16 5.18 19.56 5.17Q19.96 5.15 20.26 5.42Q20.56 5.7 20.57 6.1Q20.59 6.5 20.32 6.8L14.47 13.15Q13.92 13.75 13.23 13.31L10.48 11.57L6.88 15.69Q6.62 16 6.22 16.02Q5.81 16.05 5.51 15.78Q5.2 15.52 5.18 15.12Q5.15 14.71 5.42 14.41Z", "fill": "url(#" + id + "-knick-chart-line-metal)"}))),
    h("use", {"href": "#" + id + "-knick-chart-line-rear"})
  );
}
