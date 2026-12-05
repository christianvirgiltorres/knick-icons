// Generated from icons/more.svg
import { createElement as h, useId } from "react";

export function More({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-more-window", "d": "M17.4 12C17.4 10.78 18.38 9.8 19.6 9.8C20.82 9.8 21.8 10.78 21.8 12C21.8 13.22 20.82 14.2 19.6 14.2C18.38 14.2 17.4 13.22 17.4 12ZM2.2 12C2.2 10.78 3.18 9.8 4.4 9.8C5.62 9.8 6.6 10.78 6.6 12C6.6 13.22 5.62 14.2 4.4 14.2C3.18 14.2 2.2 13.22 2.2 12ZM9.8 12C9.8 10.78 10.78 9.8 12 9.8C13.22 9.8 14.2 10.78 14.2 12C14.2 13.22 13.22 14.2 12 14.2C10.78 14.2 9.8 13.22 9.8 12Z"}), h("linearGradient", {"id": id + "-knick-more-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-more-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-more-rear", "href": "#" + id + "-knick-more-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-more-window", "fill": "url(#" + id + "-knick-more-face)", "stroke": "url(#" + id + "-knick-more-rim)", "strokeWidth": ".34"})
  );
}
