// Generated from icons/braces.svg
import { createElement as h, useId } from "react";

export function Braces({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-braces-window", "d": "M9 5.2Q7.4 5.2 7.4 7.3V9.2Q7.4 11.08 6.52 12.12Q7.4 13.19 7.4 15V16.8Q7.4 18.9 9 18.9Q9.58 18.9 9.99 19.31Q10.4 19.72 10.4 20.3Q10.4 20.88 9.99 21.29Q9.58 21.7 9 21.7Q4.6 21.7 4.6 16.8V15Q4.6 13.57 2.86 13.39Q2.32 13.34 1.96 12.94Q1.6 12.54 1.6 12Q1.6 11.42 2.01 11.01Q2.42 10.6 3 10.6Q4.6 10.6 4.6 9.2V7.3Q4.6 2.4 9 2.4Q9.58 2.4 9.99 2.81Q10.4 3.22 10.4 3.8Q10.4 4.38 9.99 4.79Q9.58 5.2 9 5.2ZM15 2.4Q19.4 2.4 19.4 7.3V9.2Q19.4 10.6 21 10.6Q21.58 10.6 21.99 11.01Q22.4 11.42 22.4 12Q22.4 12.54 22.04 12.94Q21.68 13.34 21.14 13.39Q19.4 13.57 19.4 15V16.8Q19.4 21.7 15 21.7Q14.42 21.7 14.01 21.29Q13.6 20.88 13.6 20.3Q13.6 19.72 14.01 19.31Q14.42 18.9 15 18.9Q16.6 18.9 16.6 16.8V15Q16.6 13.19 17.48 12.12Q16.6 11.08 16.6 9.2V7.3Q16.6 5.2 15 5.2Q14.42 5.2 14.01 4.79Q13.6 4.38 13.6 3.8Q13.6 3.22 14.01 2.81Q14.42 2.4 15 2.4Z"}), h("linearGradient", {"id": id + "-knick-braces-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-braces-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-braces-rear", "href": "#" + id + "-knick-braces-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-braces-window", "fill": "url(#" + id + "-knick-braces-face)", "stroke": "url(#" + id + "-knick-braces-rim)", "strokeWidth": ".34"})
  );
}
