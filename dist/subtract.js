// Generated from icons/subtract.svg
import { createElement as h, useId } from "react";

export function Subtract({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-subtract-window", "d": "M4 9.9h16q1.3 0 1.3 1.3v1.6q0 1.3-1.3 1.3H4q-1.3 0-1.3-1.3v-1.6Q2.7 9.9 4 9.9Z"}), h("linearGradient", {"id": id + "-knick-subtract-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-subtract-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-subtract-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.14", "dy": "0.48"}), h("feGaussianBlur", {"stdDeviation": "0.36"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-subtract-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-subtract-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-subtract-window", "fill": "black", "transform": "translate(0.16 0.26)"}))),
    h("g", {"filter": "url(#" + id + "-knick-subtract-cast)"}, h("use", {"id": id + "-knick-subtract-rear", "href": "#" + id + "-knick-subtract-window", "transform": "translate(0.1 0.42)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-subtract-window", "fill": "url(#" + id + "-knick-subtract-face)", "stroke": "url(#" + id + "-knick-subtract-bevel)", "strokeWidth": "0.31", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-subtract-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-subtract-shoulder)"}))
  );
}
