// Generated from icons/arrow-redo.svg
import { createElement as h, useId } from "react";

export function ArrowRedo({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-arrow-redo-window", "d": "M13.99 5.24 16.45 7.65H12.8Q3.15 7.65 2.35 18.49Q2.31 19.09 2.7 19.55Q3.09 20 3.69 20.05Q4.29 20.09 4.75 19.7Q5.2 19.31 5.25 18.71Q5.85 10.55 12.8 10.55H16.45L13.99 12.96Q13.56 13.38 13.55 13.99Q13.54 14.59 13.96 15.01Q14.38 15.44 14.99 15.45Q15.59 15.46 16.01 15.04L21.01 10.14Q21.03 10.13 21.04 10.11Q21.46 9.69 21.45 9.09Q21.44 8.48 21.01 8.06L16.01 3.16Q15.59 2.74 14.99 2.75Q14.38 2.76 13.96 3.19Q13.54 3.61 13.55 4.21Q13.56 4.82 13.99 5.24Z"}), h("linearGradient", {"id": id + "-knick-arrow-redo-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-arrow-redo-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-arrow-redo-rear", "href": "#" + id + "-knick-arrow-redo-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-arrow-redo-window", "fill": "url(#" + id + "-knick-arrow-redo-face)", "stroke": "url(#" + id + "-knick-arrow-redo-rim)", "strokeWidth": ".34"})
  );
}
