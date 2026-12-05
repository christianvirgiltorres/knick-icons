// Generated from icons/trend-down.svg
import { createElement as h, useId } from "react";

export function TrendDown({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-trend-down-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-trend-down-window", "d": "M4.15 6.3 8.95 10.75 11.56 8.66Q12.16 8.17 12.76 8.67L19.55 14.36V11Q19.55 10.61 19.83 10.33Q20.11 10.05 20.5 10.05Q20.89 10.05 21.17 10.33Q21.45 10.61 21.45 11V16.38Q21.46 16.56 21.4 16.73Q21.33 16.9 21.2 17.04Q21.07 17.19 20.9 17.26Q20.74 17.34 20.54 17.35Q20.5 17.35 20.46 17.35H15.2Q14.81 17.35 14.53 17.07Q14.25 16.79 14.25 16.4Q14.25 16.01 14.53 15.73Q14.81 15.45 15.2 15.45H17.89L12.14 10.63L9.49 12.74Q9.22 12.96 8.87 12.95Q8.51 12.94 8.25 12.7L2.85 7.7Q2.57 7.43 2.55 7.04Q2.54 6.64 2.8 6.35Q3.07 6.07 3.46 6.05Q3.86 6.04 4.15 6.3Z"}), h("g", {"id": id + "-knick-trend-down-rear"}, h("path", {"d": "M4.15 6.3 8.95 10.75 11.56 8.66Q12.16 8.17 12.76 8.67L19.55 14.36V11Q19.55 10.61 19.83 10.33Q20.11 10.05 20.5 10.05Q20.89 10.05 21.17 10.33Q21.45 10.61 21.45 11V16.38Q21.46 16.56 21.4 16.73Q21.33 16.9 21.2 17.04Q21.07 17.19 20.9 17.26Q20.74 17.34 20.54 17.35Q20.5 17.35 20.46 17.35H15.2Q14.81 17.35 14.53 17.07Q14.25 16.79 14.25 16.4Q14.25 16.01 14.53 15.73Q14.81 15.45 15.2 15.45H17.89L12.14 10.63L9.49 12.74Q9.22 12.96 8.87 12.95Q8.51 12.94 8.25 12.7L2.85 7.7Q2.57 7.43 2.55 7.04Q2.54 6.64 2.8 6.35Q3.07 6.07 3.46 6.05Q3.86 6.04 4.15 6.3Z", "fill": "url(#" + id + "-knick-trend-down-metal)"}))),
    h("use", {"href": "#" + id + "-knick-trend-down-rear"})
  );
}
