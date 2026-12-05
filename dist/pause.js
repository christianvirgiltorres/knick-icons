// Generated from icons/pause.svg
import { createElement as h, useId } from "react";

export function Pause({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-pause-window", "d": "M17.73 3.6C18.9 3.6 19.85 4.55 19.85 5.72V18.28C19.85 19.45 18.9 20.4 17.73 20.4H15.85C14.68 20.4 13.73 19.45 13.73 18.28V5.72C13.73 4.55 14.68 3.6 15.85 3.6ZM6.27 3.6H8.15C9.32 3.6 10.27 4.55 10.27 5.72V18.28C10.27 19.45 9.32 20.4 8.15 20.4H6.27C5.1 20.4 4.15 19.45 4.15 18.28V5.72C4.15 4.55 5.1 3.6 6.27 3.6Z"}), h("linearGradient", {"id": id + "-knick-pause-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-pause-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-pause-rear", "href": "#" + id + "-knick-pause-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-pause-window", "fill": "url(#" + id + "-knick-pause-face)", "stroke": "url(#" + id + "-knick-pause-rim)", "strokeWidth": ".34"})
  );
}
