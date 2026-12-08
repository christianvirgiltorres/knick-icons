// Generated from icons/flash.svg
import { createElement as h, useId } from "react";

export function Flash({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-flash-window", "d": "M14.78 2.23 3.97 13.03q-.76.83.46.83h6.08l-1.39 7.88 10.9-12.09q.6-.71-.49-.71h-5.99Z"}), h("linearGradient", {"id": id + "-knick-flash-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-flash-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-flash-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.13", "dy": "0.46"}), h("feGaussianBlur", {"stdDeviation": "0.35"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-flash-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-flash-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-flash-window", "fill": "black", "transform": "translate(0.15 0.25)"}))),
    h("g", {"filter": "url(#" + id + "-knick-flash-cast)"}, h("use", {"id": id + "-knick-flash-rear", "href": "#" + id + "-knick-flash-window", "transform": "translate(0.09 0.41)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-flash-window", "fill": "url(#" + id + "-knick-flash-face)", "stroke": "url(#" + id + "-knick-flash-bevel)", "strokeWidth": "0.3", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-flash-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-flash-shoulder)"}))
  );
}
