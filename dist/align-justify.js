// Generated from icons/align-justify.svg
import { createElement as h, useId } from "react";

export function AlignJustify({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-align-justify-window", "d": "M3 8.35H21Q21.52 8.35 21.88 8.72Q22.25 9.08 22.25 9.6Q22.25 10.12 21.88 10.48Q21.52 10.85 21 10.85H3Q2.48 10.85 2.12 10.48Q1.75 10.12 1.75 9.6Q1.75 9.08 2.12 8.72Q2.48 8.35 3 8.35ZM3 3.55H21Q21.52 3.55 21.88 3.92Q22.25 4.28 22.25 4.8Q22.25 5.32 21.88 5.68Q21.52 6.05 21 6.05H3Q2.48 6.05 2.12 5.68Q1.75 5.32 1.75 4.8Q1.75 4.28 2.12 3.92Q2.48 3.55 3 3.55ZM3 17.95H21Q21.52 17.95 21.88 18.32Q22.25 18.68 22.25 19.2Q22.25 19.72 21.88 20.08Q21.52 20.45 21 20.45H3Q2.48 20.45 2.12 20.08Q1.75 19.72 1.75 19.2Q1.75 18.68 2.12 18.32Q2.48 17.95 3 17.95ZM3 13.15H21Q21.52 13.15 21.88 13.52Q22.25 13.88 22.25 14.4Q22.25 14.92 21.88 15.28Q21.52 15.65 21 15.65H3Q2.48 15.65 2.12 15.28Q1.75 14.92 1.75 14.4Q1.75 13.88 2.12 13.52Q2.48 13.15 3 13.15Z"}), h("linearGradient", {"id": id + "-knick-align-justify-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-align-justify-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-align-justify-rear", "href": "#" + id + "-knick-align-justify-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-align-justify-window", "fill": "url(#" + id + "-knick-align-justify-face)", "stroke": "url(#" + id + "-knick-align-justify-rim)", "strokeWidth": ".34"})
  );
}
