// Generated from icons/share.svg
import { createElement as h, useId } from "react";

export function Share({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-share-window", "d": "M14.8 5.7C14.8 4.04 16.14 2.7 17.8 2.7C19.46 2.7 20.8 4.04 20.8 5.7C20.8 7.36 19.46 8.7 17.8 8.7C17.05 8.7 16.37 8.43 15.85 7.98L8.5 11.84C8.5 11.89 8.5 11.94 8.5 12C8.5 12.06 8.5 12.11 8.5 12.16L15.85 16.02C16.37 15.57 17.05 15.3 17.8 15.3C19.46 15.3 20.8 16.64 20.8 18.3C20.8 19.96 19.46 21.3 17.8 21.3C16.14 21.3 14.8 19.96 14.8 18.3C14.8 18.26 14.8 18.22 14.8 18.19L7.42 14.31C6.9 14.74 6.23 15 5.5 15C3.84 15 2.5 13.66 2.5 12C2.5 10.34 3.84 9 5.5 9C6.23 9 6.9 9.26 7.42 9.69L14.8 5.81C14.8 5.78 14.8 5.74 14.8 5.7Z"}), h("linearGradient", {"id": id + "-knick-share-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-share-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-share-rear", "href": "#" + id + "-knick-share-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-share-window", "fill": "url(#" + id + "-knick-share-face)", "stroke": "url(#" + id + "-knick-share-rim)", "strokeWidth": ".34"})
  );
}
