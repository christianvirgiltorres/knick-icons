// Generated from icons/list.svg
import { createElement as h, useId } from "react";

export function List({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-list-window", "d": "M9.6 16.85H19.6Q20.16 16.85 20.55 17.25Q20.95 17.64 20.95 18.2Q20.95 18.76 20.55 19.15Q20.16 19.55 19.6 19.55H9.6Q9.04 19.55 8.65 19.15Q8.25 18.76 8.25 18.2Q8.25 17.64 8.65 17.25Q9.04 16.85 9.6 16.85ZM9.6 10.65H19.6Q20.16 10.65 20.55 11.05Q20.95 11.44 20.95 12Q20.95 12.56 20.55 12.95Q20.16 13.35 19.6 13.35H9.6Q9.04 13.35 8.65 12.95Q8.25 12.56 8.25 12Q8.25 11.44 8.65 11.05Q9.04 10.65 9.6 10.65ZM9.6 4.45H19.6Q20.16 4.45 20.55 4.85Q20.95 5.24 20.95 5.8Q20.95 6.36 20.55 6.75Q20.16 7.15 19.6 7.15H9.6Q9.04 7.15 8.65 6.75Q8.25 6.36 8.25 5.8Q8.25 5.24 8.65 4.85Q9.04 4.45 9.6 4.45ZM2.8 12C2.8 11.17 3.47 10.5 4.3 10.5C5.13 10.5 5.8 11.17 5.8 12C5.8 12.83 5.13 13.5 4.3 13.5C3.47 13.5 2.8 12.83 2.8 12ZM2.8 5.8C2.8 4.97 3.47 4.3 4.3 4.3C5.13 4.3 5.8 4.97 5.8 5.8C5.8 6.63 5.13 7.3 4.3 7.3C3.47 7.3 2.8 6.63 2.8 5.8ZM2.8 18.2C2.8 17.37 3.47 16.7 4.3 16.7C5.13 16.7 5.8 17.37 5.8 18.2C5.8 19.03 5.13 19.7 4.3 19.7C3.47 19.7 2.8 19.03 2.8 18.2Z"}), h("linearGradient", {"id": id + "-knick-list-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-list-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-list-rear", "href": "#" + id + "-knick-list-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-list-window", "fill": "url(#" + id + "-knick-list-face)", "stroke": "url(#" + id + "-knick-list-rim)", "strokeWidth": ".34"})
  );
}
