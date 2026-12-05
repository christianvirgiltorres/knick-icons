// Generated from icons/chart-area.svg
import { createElement as h, useId } from "react";

export function ChartArea({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-chart-area-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-chart-area-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-chart-area-window", "d": "M4.07 3.65V19.48H20.8Q21.16 19.48 21.42 19.73Q21.67 19.99 21.67 20.35Q21.67 20.71 21.42 20.97Q21.16 21.22 20.8 21.23H3.2Q2.84 21.22 2.58 20.97Q2.32 20.71 2.33 20.35V3.65Q2.32 3.29 2.58 3.03Q2.84 2.78 3.2 2.78Q3.56 2.78 3.82 3.03Q4.07 3.29 4.07 3.65Z"}), h("g", {"id": id + "-knick-chart-area-rear"}, h("path", {"d": "M4.07 3.65V19.48H20.8Q21.16 19.48 21.42 19.73Q21.67 19.99 21.67 20.35Q21.67 20.71 21.42 20.97Q21.16 21.22 20.8 21.23H3.2Q2.84 21.22 2.58 20.97Q2.32 20.71 2.33 20.35V3.65Q2.32 3.29 2.58 3.03Q2.84 2.78 3.2 2.78Q3.56 2.78 3.82 3.03Q4.07 3.29 4.07 3.65Z", "fill": "url(#" + id + "-knick-chart-area-smoke)"}), h("path", {"d": "M6.1 16.8V13.45L10.25 8.98L14.15 11.08L19.15 5.53V16.8H6.1Z", "fill": "url(#" + id + "-knick-chart-area-metal)"}))),
    h("use", {"href": "#" + id + "-knick-chart-area-rear"})
  );
}
