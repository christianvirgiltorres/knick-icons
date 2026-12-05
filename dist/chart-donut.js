// Generated from icons/chart-donut.svg
import { createElement as h, useId } from "react";

export function ChartDonut({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-chart-donut-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("linearGradient", {"id": id + "-knick-chart-donut-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-chart-donut-window", "d": "M2.8 12C2.8 7.19 6.49 3.24 11.2 2.83V6.46C8.49 6.84 6.4 9.18 6.4 12C6.4 15.09 8.91 17.6 12 17.6C13.28 17.6 14.46 17.17 15.4 16.45L17.96 19.01C16.36 20.37 14.27 21.2 12 21.2C6.92 21.2 2.8 17.08 2.8 12ZM12.8 6.46V2.83C17.51 3.24 21.2 7.19 21.2 12C21.2 14.27 20.37 16.36 19.01 17.96L16.45 15.4C17.17 14.46 17.6 13.28 17.6 12C17.6 9.18 15.51 6.84 12.8 6.46Z"}), h("g", {"id": id + "-knick-chart-donut-rear"}, h("path", {"d": "M12.8 6.46V2.83C17.51 3.24 21.2 7.19 21.2 12C21.2 14.27 20.37 16.36 19.01 17.96L16.45 15.4C17.17 14.46 17.6 13.28 17.6 12C17.6 9.18 15.51 6.84 12.8 6.46ZM4.66 17.54 8.76 20.5 14.98 20.56 17.88 18.93 17.96 19.01C16.36 20.37 14.27 21.2 12 21.2C9 21.2 6.34 19.76 4.66 17.54ZM11.2 2.9 4.98 6.05C6.5 4.25 8.71 3.05 11.2 2.83V2.9ZM2.93 13.56 3.6 15.76C3.29 15.07 3.06 14.33 2.93 13.56ZM10.21 17.31 9.9 17.4 9.58 17.05C9.79 17.15 10 17.24 10.21 17.31Z", "fill": "url(#" + id + "-knick-chart-donut-frost)"}), h("path", {"d": "M2.8 12C2.8 9.73 3.62 7.66 4.98 6.05L11.2 2.9V6.46C8.49 6.84 6.4 9.18 6.4 12C6.4 14.23 7.7 16.15 9.58 17.05L9.9 17.4L10.21 17.31C10.77 17.5 11.38 17.6 12 17.6C13.28 17.6 14.46 17.17 15.4 16.45L17.88 18.93L14.98 20.56L8.76 20.5L4.66 17.54C4.24 16.99 3.89 16.4 3.6 15.76L2.93 13.56C2.84 13.05 2.8 12.53 2.8 12Z", "fill": "url(#" + id + "-knick-chart-donut-metal)"}))),
    h("use", {"href": "#" + id + "-knick-chart-donut-rear"})
  );
}
