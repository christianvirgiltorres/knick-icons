// Generated from icons/rewind.svg
import { createElement as h, useId } from "react";

export function Rewind({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-rewind-window", "d": "M21.9 6.3Q21.9 5.51 21.57 5.33Q21.23 5.15 20.55 5.6L12.8 10.85Q12.08 11.38 12.08 11.9Q12.07 12.42 12.8 12.95L20.55 18.2Q21.23 18.65 21.57 18.47Q21.9 18.29 21.9 17.5ZM11.3 6.3Q11.3 5.51 10.97 5.33Q10.63 5.15 9.95 5.6L2.2 10.85Q1.48 11.38 1.48 11.9Q1.48 12.42 2.2 12.95L9.95 18.2Q10.63 18.65 10.97 18.47Q11.3 18.29 11.3 17.5Z"}), h("linearGradient", {"id": id + "-knick-rewind-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-rewind-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-rewind-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.16", "dy": "0.54"}), h("feGaussianBlur", {"stdDeviation": "0.41"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-rewind-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-rewind-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-rewind-window", "fill": "black", "transform": "translate(0.17 0.29)"}))),
    h("g", {"filter": "url(#" + id + "-knick-rewind-cast)"}, h("use", {"id": id + "-knick-rewind-rear", "href": "#" + id + "-knick-rewind-window", "transform": "translate(0.11 0.45)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-rewind-window", "fill": "url(#" + id + "-knick-rewind-face)", "stroke": "url(#" + id + "-knick-rewind-bevel)", "strokeWidth": "0.34", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-rewind-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-rewind-shoulder)"}))
  );
}
