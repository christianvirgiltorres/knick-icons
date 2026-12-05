// Generated from icons/fast-forward.svg
import { createElement as h, useId } from "react";

export function FastForward({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-fast-forward-window", "d": "M2.1 6.3Q2.1 5.51 2.43 5.33Q2.77 5.15 3.45 5.6L11.2 10.85Q11.92 11.38 11.92 11.9Q11.93 12.42 11.2 12.95L3.45 18.2Q2.77 18.65 2.43 18.47Q2.1 18.29 2.1 17.5ZM12.7 6.3Q12.7 5.51 13.03 5.33Q13.37 5.15 14.05 5.6L21.8 10.85Q22.52 11.38 22.52 11.9Q22.52 12.42 21.8 12.95L14.05 18.2Q13.37 18.65 13.03 18.47Q12.7 18.29 12.7 17.5Z"}), h("linearGradient", {"id": id + "-knick-fast-forward-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-fast-forward-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-fast-forward-rear", "href": "#" + id + "-knick-fast-forward-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-fast-forward-window", "fill": "url(#" + id + "-knick-fast-forward-face)", "stroke": "url(#" + id + "-knick-fast-forward-rim)", "strokeWidth": ".34"})
  );
}
