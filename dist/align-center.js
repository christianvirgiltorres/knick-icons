// Generated from icons/align-center.svg
import { createElement as h, useId } from "react";

export function AlignCenter({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-align-center-window", "d": "M3 3.55H21Q21.52 3.55 21.88 3.92Q22.25 4.28 22.25 4.8Q22.25 5.32 21.88 5.68Q21.52 6.05 21 6.05H3Q2.48 6.05 2.12 5.68Q1.75 5.32 1.75 4.8Q1.75 4.28 2.12 3.92Q2.48 3.55 3 3.55ZM3 13.15H21Q21.52 13.15 21.88 13.52Q22.25 13.88 22.25 14.4Q22.25 14.92 21.88 15.28Q21.52 15.65 21 15.65H3Q2.48 15.65 2.12 15.28Q1.75 14.92 1.75 14.4Q1.75 13.88 2.12 13.52Q2.48 13.15 3 13.15ZM6 8.35H18Q18.52 8.35 18.88 8.72Q19.25 9.08 19.25 9.6Q19.25 10.12 18.88 10.48Q18.52 10.85 18 10.85H6Q5.48 10.85 5.12 10.48Q4.75 10.12 4.75 9.6Q4.75 9.08 5.12 8.72Q5.48 8.35 6 8.35ZM6 17.95H18Q18.52 17.95 18.88 18.32Q19.25 18.68 19.25 19.2Q19.25 19.72 18.88 20.08Q18.52 20.45 18 20.45H6Q5.48 20.45 5.12 20.08Q4.75 19.72 4.75 19.2Q4.75 18.68 5.12 18.32Q5.48 17.95 6 17.95Z"}), h("linearGradient", {"id": id + "-knick-align-center-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-align-center-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-align-center-rear", "href": "#" + id + "-knick-align-center-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-align-center-window", "fill": "url(#" + id + "-knick-align-center-face)", "stroke": "url(#" + id + "-knick-align-center-rim)", "strokeWidth": ".34"})
  );
}
