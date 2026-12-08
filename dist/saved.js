// Generated from icons/saved.svg
import { createElement as h, useId } from "react";

export function Saved({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-saved-window", "d": "M5.59 4.92q0-2.16 2.22-2.16h8.38q2.22 0 2.22 2.16v15.31q0 1.38-1.22.57L12 17.28 6.81 20.8q-1.22.81-1.22-.57Z"}), h("linearGradient", {"id": id + "-knick-saved-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-saved-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-saved-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.17", "dy": "0.6"}), h("feGaussianBlur", {"stdDeviation": "0.45"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-saved-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-saved-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-saved-window", "fill": "black", "transform": "translate(0.19 0.32)"}))),
    h("g", {"filter": "url(#" + id + "-knick-saved-cast)"}, h("use", {"id": id + "-knick-saved-rear", "href": "#" + id + "-knick-saved-window", "transform": "translate(0.12 0.49)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-saved-window", "fill": "url(#" + id + "-knick-saved-face)", "stroke": "url(#" + id + "-knick-saved-bevel)", "strokeWidth": "0.37", "strokeLinejoin": "round"}), h("path", {"d": "m8.1 10.6 2.65 2.7 5.1-5.3", "fill": "none", "stroke": "#fafafa", "strokeWidth": "1.85", "strokeLinecap": "round", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-saved-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-saved-shoulder)"}))
  );
}
