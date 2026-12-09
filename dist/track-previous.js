// Generated from icons/track-previous.svg
import { createElement as h, useId } from "react";

export function TrackPrevious({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-track-previous-window", "d": "M19.5 5.4Q19.5 4.13 18.4 4.72L8.9 10.98Q7.55 11.87 8.9 12.82L18.36 19.13Q19.5 19.85 19.5 18.48ZM4.25 5.15Q4.25 4.45 4.95 4.45H6.2Q6.9 4.45 6.9 5.15V18.75Q6.9 19.45 6.2 19.45H4.95Q4.25 19.45 4.25 18.75Z"}), h("linearGradient", {"id": id + "-knick-track-previous-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-track-previous-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-track-previous-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.16", "dy": "0.54"}), h("feGaussianBlur", {"stdDeviation": "0.41"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-track-previous-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-track-previous-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-track-previous-window", "fill": "black", "transform": "translate(0.17 0.29)"}))),
    h("g", {"filter": "url(#" + id + "-knick-track-previous-cast)"}, h("use", {"id": id + "-knick-track-previous-rear", "href": "#" + id + "-knick-track-previous-window", "transform": "translate(0.11 0.45)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-track-previous-window", "fill": "url(#" + id + "-knick-track-previous-face)", "stroke": "url(#" + id + "-knick-track-previous-bevel)", "strokeWidth": "0.34", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-track-previous-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-track-previous-shoulder)"}))
  );
}
