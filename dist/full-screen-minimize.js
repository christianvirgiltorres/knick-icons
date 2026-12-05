// Generated from icons/full-screen-minimize.svg
import { createElement as h, useId } from "react";

export function FullScreenMinimize({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-full-screen-minimize-window", "d": "M3.5 7.2H7.2V3.5Q7.2 2.92 7.61 2.51Q8.02 2.1 8.6 2.1Q9.18 2.1 9.59 2.51Q10 2.92 10 3.5V8.6Q10 9.18 9.59 9.59Q9.18 10 8.6 10H3.5Q2.92 10 2.51 9.59Q2.1 9.18 2.1 8.6Q2.1 8.02 2.51 7.61Q2.92 7.2 3.5 7.2ZM16.8 3.5V7.2H20.5Q21.08 7.2 21.49 7.61Q21.9 8.02 21.9 8.6Q21.9 9.18 21.49 9.59Q21.08 10 20.5 10H15.4Q14.82 10 14.41 9.59Q14 9.18 14 8.6V3.5Q14 2.92 14.41 2.51Q14.82 2.1 15.4 2.1Q15.98 2.1 16.39 2.51Q16.8 2.92 16.8 3.5ZM7.2 20.5V16.8H3.5Q2.92 16.8 2.51 16.39Q2.1 15.98 2.1 15.4Q2.1 14.82 2.51 14.41Q2.92 14 3.5 14H8.6Q9.18 14 9.59 14.41Q10 14.82 10 15.4V20.5Q10 21.08 9.59 21.49Q9.18 21.9 8.6 21.9Q8.02 21.9 7.61 21.49Q7.2 21.08 7.2 20.5ZM20.5 16.8H16.8V20.5Q16.8 21.08 16.39 21.49Q15.98 21.9 15.4 21.9Q14.82 21.9 14.41 21.49Q14 21.08 14 20.5V15.4Q14 14.82 14.41 14.41Q14.82 14 15.4 14H20.5Q21.08 14 21.49 14.41Q21.9 14.82 21.9 15.4Q21.9 15.98 21.49 16.39Q21.08 16.8 20.5 16.8Z"}), h("linearGradient", {"id": id + "-knick-full-screen-minimize-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-full-screen-minimize-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-full-screen-minimize-rear", "href": "#" + id + "-knick-full-screen-minimize-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-full-screen-minimize-window", "fill": "url(#" + id + "-knick-full-screen-minimize-face)", "stroke": "url(#" + id + "-knick-full-screen-minimize-rim)", "strokeWidth": ".34"})
  );
}
