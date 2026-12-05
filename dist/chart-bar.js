// Generated from icons/chart-bar.svg
import { createElement as h, useId } from "react";

export function ChartBar({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-chart-bar-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-chart-bar-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-chart-bar-window", "d": "M4.07 3.65V19.48H20.8Q21.16 19.48 21.42 19.73Q21.67 19.99 21.67 20.35Q21.67 20.71 21.42 20.97Q21.16 21.22 20.8 21.23H3.2Q2.84 21.22 2.58 20.97Q2.32 20.71 2.33 20.35V3.65Q2.32 3.29 2.58 3.03Q2.84 2.78 3.2 2.78Q3.56 2.78 3.82 3.03Q4.07 3.29 4.07 3.65Z"}), h("g", {"id": id + "-knick-chart-bar-rear"}, h("path", {"d": "M4.07 3.65V19.48H20.8Q21.16 19.48 21.42 19.73Q21.67 19.99 21.67 20.35Q21.67 20.71 21.42 20.97Q21.16 21.22 20.8 21.23H3.2Q2.84 21.22 2.58 20.97Q2.32 20.71 2.33 20.35V3.65Q2.32 3.29 2.58 3.03Q2.84 2.78 3.2 2.78Q3.56 2.78 3.82 3.03Q4.07 3.29 4.07 3.65Z", "fill": "url(#" + id + "-knick-chart-bar-smoke)"}), h("path", {"d": "M16.8 5.05H18.63Q19.29 5.05 19.29 5.71V16.8Q19.29 17.46 18.63 17.46H16.8Q16.14 17.46 16.14 16.8V5.71Q16.14 5.05 16.8 5.05ZM11.93 8.65H13.76Q14.42 8.65 14.42 9.31V16.8Q14.42 17.46 13.76 17.46H11.93Q11.27 17.46 11.27 16.8V9.31Q11.27 8.65 11.93 8.65ZM7.06 12H8.89Q9.55 12 9.55 12.66V16.8Q9.55 17.46 8.89 17.46H7.06Q6.4 17.46 6.4 16.8V12.66Q6.4 12 7.06 12Z", "fill": "url(#" + id + "-knick-chart-bar-metal)"}))),
    h("use", {"href": "#" + id + "-knick-chart-bar-rear"})
  );
}
