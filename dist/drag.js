// Generated from icons/drag.svg
import { createElement as h, useId } from "react";

export function Drag({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-drag-window", "d": "M6.5 19.3C6.5 18.31 7.31 17.5 8.3 17.5C9.29 17.5 10.1 18.31 10.1 19.3C10.1 20.29 9.29 21.1 8.3 21.1C7.31 21.1 6.5 20.29 6.5 19.3ZM13.9 19.3C13.9 18.31 14.71 17.5 15.7 17.5C16.69 17.5 17.5 18.31 17.5 19.3C17.5 20.29 16.69 21.1 15.7 21.1C14.71 21.1 13.9 20.29 13.9 19.3ZM6.5 4.7C6.5 3.71 7.31 2.9 8.3 2.9C9.29 2.9 10.1 3.71 10.1 4.7C10.1 5.69 9.29 6.5 8.3 6.5C7.31 6.5 6.5 5.69 6.5 4.7ZM13.9 4.7C13.9 3.71 14.71 2.9 15.7 2.9C16.69 2.9 17.5 3.71 17.5 4.7C17.5 5.69 16.69 6.5 15.7 6.5C14.71 6.5 13.9 5.69 13.9 4.7ZM6.5 12C6.5 11.01 7.31 10.2 8.3 10.2C9.29 10.2 10.1 11.01 10.1 12C10.1 12.99 9.29 13.8 8.3 13.8C7.31 13.8 6.5 12.99 6.5 12ZM13.9 12C13.9 11.01 14.71 10.2 15.7 10.2C16.69 10.2 17.5 11.01 17.5 12C17.5 12.99 16.69 13.8 15.7 13.8C14.71 13.8 13.9 12.99 13.9 12Z"}), h("linearGradient", {"id": id + "-knick-drag-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-drag-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-drag-rear", "href": "#" + id + "-knick-drag-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-drag-window", "fill": "url(#" + id + "-knick-drag-face)", "stroke": "url(#" + id + "-knick-drag-rim)", "strokeWidth": ".34"})
  );
}
