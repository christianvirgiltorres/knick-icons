// Generated from icons/trend-up.svg
import { createElement as h, useId } from "react";

export function TrendUp({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-trend-up-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-trend-up-window", "d": "M2.85 16.3 8.25 11.3Q8.51 11.06 8.87 11.05Q9.22 11.04 9.49 11.26L12.14 13.37L17.89 8.55H15.2Q14.81 8.55 14.53 8.27Q14.25 7.99 14.25 7.6Q14.25 7.21 14.53 6.93Q14.81 6.65 15.2 6.65H20.46Q20.5 6.65 20.54 6.65Q20.74 6.66 20.9 6.74Q21.07 6.81 21.2 6.96Q21.33 7.1 21.4 7.27Q21.46 7.44 21.45 7.62V13Q21.45 13.39 21.17 13.67Q20.89 13.95 20.5 13.95Q20.11 13.95 19.83 13.67Q19.55 13.39 19.55 13V9.64L12.76 15.33Q12.16 15.83 11.56 15.34L8.95 13.25L4.15 17.7Q3.86 17.96 3.46 17.95Q3.07 17.93 2.8 17.65Q2.54 17.36 2.55 16.96Q2.57 16.57 2.85 16.3Z"}), h("g", {"id": id + "-knick-trend-up-rear"}, h("path", {"d": "M2.85 16.3 8.25 11.3Q8.51 11.06 8.87 11.05Q9.22 11.04 9.49 11.26L12.14 13.37L17.89 8.55H15.2Q14.81 8.55 14.53 8.27Q14.25 7.99 14.25 7.6Q14.25 7.21 14.53 6.93Q14.81 6.65 15.2 6.65H20.46Q20.5 6.65 20.54 6.65Q20.74 6.66 20.9 6.74Q21.07 6.81 21.2 6.96Q21.33 7.1 21.4 7.27Q21.46 7.44 21.45 7.62V13Q21.45 13.39 21.17 13.67Q20.89 13.95 20.5 13.95Q20.11 13.95 19.83 13.67Q19.55 13.39 19.55 13V9.64L12.76 15.33Q12.16 15.83 11.56 15.34L8.95 13.25L4.15 17.7Q3.86 17.96 3.46 17.95Q3.07 17.93 2.8 17.65Q2.54 17.36 2.55 16.96Q2.57 16.57 2.85 16.3Z", "fill": "url(#" + id + "-knick-trend-up-metal)"}))),
    h("use", {"href": "#" + id + "-knick-trend-up-rear"})
  );
}
