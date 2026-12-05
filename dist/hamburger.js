// Generated from icons/hamburger.svg
import { createElement as h, useId } from "react";

export function Hamburger({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-hamburger-window", "d": "M4.2 4.4H19.8Q20.38 4.4 20.79 4.81Q21.2 5.22 21.2 5.8Q21.2 6.38 20.79 6.79Q20.38 7.2 19.8 7.2H4.2Q3.62 7.2 3.21 6.79Q2.8 6.38 2.8 5.8Q2.8 5.22 3.21 4.81Q3.62 4.4 4.2 4.4ZM4.2 10.6H19.8Q20.38 10.6 20.79 11.01Q21.2 11.42 21.2 12Q21.2 12.58 20.79 12.99Q20.38 13.4 19.8 13.4H4.2Q3.62 13.4 3.21 12.99Q2.8 12.58 2.8 12Q2.8 11.42 3.21 11.01Q3.62 10.6 4.2 10.6ZM4.2 16.8H19.8Q20.38 16.8 20.79 17.21Q21.2 17.62 21.2 18.2Q21.2 18.78 20.79 19.19Q20.38 19.6 19.8 19.6H4.2Q3.62 19.6 3.21 19.19Q2.8 18.78 2.8 18.2Q2.8 17.62 3.21 17.21Q3.62 16.8 4.2 16.8Z"}), h("linearGradient", {"id": id + "-knick-hamburger-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-hamburger-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-hamburger-rear", "href": "#" + id + "-knick-hamburger-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-hamburger-window", "fill": "url(#" + id + "-knick-hamburger-face)", "stroke": "url(#" + id + "-knick-hamburger-rim)", "strokeWidth": ".34"})
  );
}
