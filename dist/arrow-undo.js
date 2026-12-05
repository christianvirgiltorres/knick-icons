// Generated from icons/arrow-undo.svg
import { createElement as h, useId } from "react";

export function ArrowUndo({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-arrow-undo-window", "d": "M10.01 5.24 7.55 7.65H11.2Q20.85 7.65 21.65 18.49Q21.69 19.09 21.3 19.55Q20.91 20 20.31 20.05Q19.71 20.09 19.25 19.7Q18.8 19.31 18.75 18.71Q18.15 10.55 11.2 10.55H7.55L10.01 12.96Q10.44 13.38 10.45 13.99Q10.46 14.59 10.04 15.01Q9.62 15.44 9.01 15.45Q8.41 15.46 7.99 15.04L2.99 10.14Q2.97 10.13 2.96 10.11Q2.54 9.69 2.55 9.09Q2.56 8.48 2.99 8.06L7.99 3.16Q8.41 2.74 9.01 2.75Q9.62 2.76 10.04 3.19Q10.46 3.61 10.45 4.21Q10.44 4.82 10.01 5.24Z"}), h("linearGradient", {"id": id + "-knick-arrow-undo-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-arrow-undo-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-arrow-undo-rear", "href": "#" + id + "-knick-arrow-undo-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-arrow-undo-window", "fill": "url(#" + id + "-knick-arrow-undo-face)", "stroke": "url(#" + id + "-knick-arrow-undo-rim)", "strokeWidth": ".34"})
  );
}
