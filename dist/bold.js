// Generated from icons/bold.svg
import { createElement as h, useId } from "react";

export function Bold({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-bold-window", "d": "M7 2.9H12.6Q15.24 2.9 16.89 4.42Q18.48 5.88 18.48 8Q18.48 9.89 17.22 11.25Q17.41 11.39 17.58 11.54Q19.45 13.14 19.45 15.5Q19.45 17.86 17.58 19.46Q15.67 21.1 12.6 21.1H7Q6.34 21.1 5.87 20.63Q5.4 20.16 5.4 19.5V4.5Q5.4 3.84 5.87 3.37Q6.34 2.9 7 2.9ZM8.6 13.1V17.9H12.6Q16.25 17.9 16.25 15.5Q16.25 13.1 12.6 13.1H8.6ZM12.6 9.9Q15.27 9.9 15.27 8Q15.27 6.1 12.6 6.1H8.6V9.9H12.6Z"}), h("linearGradient", {"id": id + "-knick-bold-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-bold-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-bold-rear", "href": "#" + id + "-knick-bold-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-bold-window", "fill": "url(#" + id + "-knick-bold-face)", "stroke": "url(#" + id + "-knick-bold-rim)", "strokeWidth": ".34"})
  );
}
