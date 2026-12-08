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
    h("defs", null, h("path", {"id": id + "-knick-fast-forward-window", "d": "M2.1 6.3Q2.1 5.51 2.43 5.33Q2.77 5.15 3.45 5.6L11.2 10.85Q11.92 11.38 11.92 11.9Q11.93 12.42 11.2 12.95L3.45 18.2Q2.77 18.65 2.43 18.47Q2.1 18.29 2.1 17.5ZM12.7 6.3Q12.7 5.51 13.03 5.33Q13.37 5.15 14.05 5.6L21.8 10.85Q22.52 11.38 22.52 11.9Q22.52 12.42 21.8 12.95L14.05 18.2Q13.37 18.65 13.03 18.47Q12.7 18.29 12.7 17.5Z"}), h("linearGradient", {"id": id + "-knick-fast-forward-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-fast-forward-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-fast-forward-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.16", "dy": "0.54"}), h("feGaussianBlur", {"stdDeviation": "0.41"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-fast-forward-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-fast-forward-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-fast-forward-window", "fill": "black", "transform": "translate(0.17 0.29)"}))),
    h("g", {"filter": "url(#" + id + "-knick-fast-forward-cast)"}, h("use", {"id": id + "-knick-fast-forward-rear", "href": "#" + id + "-knick-fast-forward-window", "transform": "translate(0.11 0.45)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-fast-forward-window", "fill": "url(#" + id + "-knick-fast-forward-face)", "stroke": "url(#" + id + "-knick-fast-forward-bevel)", "strokeWidth": "0.34", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-fast-forward-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-fast-forward-shoulder)"}))
  );
}
