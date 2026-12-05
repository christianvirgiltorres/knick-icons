// Generated from icons/chart-scatter.svg
import { createElement as h, useId } from "react";

export function ChartScatter({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-chart-scatter-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-chart-scatter-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-chart-scatter-window", "d": "M4.07 3.65V19.48H20.8Q21.16 19.48 21.42 19.73Q21.67 19.99 21.67 20.35Q21.67 20.71 21.42 20.97Q21.16 21.22 20.8 21.23H3.2Q2.84 21.22 2.58 20.97Q2.32 20.71 2.33 20.35V3.65Q2.32 3.29 2.58 3.03Q2.84 2.78 3.2 2.78Q3.56 2.78 3.82 3.03Q4.07 3.29 4.07 3.65Z"}), h("g", {"id": id + "-knick-chart-scatter-rear"}, h("path", {"d": "M4.07 3.65V19.48H20.8Q21.16 19.48 21.42 19.73Q21.67 19.99 21.67 20.35Q21.67 20.71 21.42 20.97Q21.16 21.22 20.8 21.23H3.2Q2.84 21.22 2.58 20.97Q2.32 20.71 2.33 20.35V3.65Q2.32 3.29 2.58 3.03Q2.84 2.78 3.2 2.78Q3.56 2.78 3.82 3.03Q4.07 3.29 4.07 3.65Z", "fill": "url(#" + id + "-knick-chart-scatter-smoke)"}), h("path", {"d": "M12.31 7.72C12.31 6.98 12.91 6.38 13.65 6.38C14.39 6.38 14.99 6.98 14.99 7.72C14.99 8.46 14.39 9.06 13.65 9.06C12.91 9.06 12.31 8.46 12.31 7.72ZM17.82 5.9C17.82 5.2 18.38 4.64 19.08 4.64C19.78 4.64 20.34 5.2 20.34 5.9C20.34 6.6 19.78 7.16 19.08 7.16C18.38 7.16 17.82 6.6 17.82 5.9ZM8.9 11.45C8.9 10.76 9.46 10.2 10.15 10.2C10.84 10.2 11.4 10.76 11.4 11.45C11.4 12.14 10.84 12.7 10.15 12.7C9.46 12.7 8.9 12.14 8.9 11.45ZM10.86 15.9C10.86 15.25 11.38 14.73 12.03 14.73C12.68 14.73 13.2 15.25 13.2 15.9C13.2 16.55 12.68 17.07 12.03 17.07C11.38 17.07 10.86 16.55 10.86 15.9ZM15.67 10.07C15.67 9.43 16.18 8.92 16.82 8.92C17.46 8.92 17.97 9.43 17.97 10.07C17.97 10.71 17.46 11.22 16.82 11.22C16.18 11.22 15.67 10.71 15.67 10.07ZM5.91 14.55C5.91 13.92 6.42 13.41 7.05 13.41C7.68 13.41 8.19 13.92 8.19 14.55C8.19 15.18 7.68 15.69 7.05 15.69C6.42 15.69 5.91 15.18 5.91 14.55Z", "fill": "url(#" + id + "-knick-chart-scatter-metal)"}))),
    h("use", {"href": "#" + id + "-knick-chart-scatter-rear"})
  );
}
