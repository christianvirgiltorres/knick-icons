// Generated from icons/airplane.svg
import { createElement as h, useId } from "react";

export function Airplane({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-airplane-window", "d": "M11.02 3.83q.98-2.66 1.96 0l.85 5.62 7.08 4.73q.72.49.44 1.28l-.38 1.06-7.31-2.09-.51 4.43 2.24 1.62v1.02L12 20.43l-3.39 1.07v-1.02l2.24-1.62-.51-4.43-7.31 2.09-.38-1.06q-.28-.79.44-1.28l7.08-4.73Z"}), h("linearGradient", {"id": id + "-knick-airplane-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-airplane-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-airplane-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.13", "dy": "0.44"}), h("feGaussianBlur", {"stdDeviation": "0.33"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-airplane-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-airplane-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-airplane-window", "fill": "black", "transform": "translate(0.15 0.24)"}))),
    h("g", {"filter": "url(#" + id + "-knick-airplane-cast)"}, h("use", {"id": id + "-knick-airplane-rear", "href": "#" + id + "-knick-airplane-window", "transform": "translate(0.09 0.39)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-airplane-window", "fill": "url(#" + id + "-knick-airplane-face)", "stroke": "url(#" + id + "-knick-airplane-bevel)", "strokeWidth": "0.29", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-airplane-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-airplane-shoulder)"}))
  );
}
