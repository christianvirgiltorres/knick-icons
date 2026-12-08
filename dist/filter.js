// Generated from icons/filter.svg
import { createElement as h, useId } from "react";

export function Filter({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-filter-window", "d": "M3.3 3.8h17.4q1.42 0 .55 1.25l-6.42 8.4q-.6.72-.6 1.7v3.35q0 .68-.58 1.12l-3.18 2.02q-.82.5-.82-.56v-6.1q0-.9-.6-1.61L2.73 5.06q-.85-1.26.57-1.26Z"}), h("linearGradient", {"id": id + "-knick-filter-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-filter-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-filter-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.17", "dy": "0.6"}), h("feGaussianBlur", {"stdDeviation": "0.45"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-filter-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-filter-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-filter-window", "fill": "black", "transform": "translate(0.19 0.32)"}))),
    h("g", {"filter": "url(#" + id + "-knick-filter-cast)"}, h("use", {"id": id + "-knick-filter-rear", "href": "#" + id + "-knick-filter-window", "transform": "translate(0.12 0.49)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-filter-window", "fill": "url(#" + id + "-knick-filter-face)", "stroke": "url(#" + id + "-knick-filter-bevel)", "strokeWidth": "0.37", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-filter-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-filter-shoulder)"}))
  );
}
