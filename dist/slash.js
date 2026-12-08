// Generated from icons/slash.svg
import { createElement as h, useId } from "react";

export function Slash({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-slash-metal", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#d4d4da"}), h("stop", {"offset": "0.27", "stopColor": "#aaaab4"}), h("stop", {"offset": "0.66", "stopColor": "#82828e"}), h("stop", {"offset": "1", "stopColor": "#555561"})), h("path", {"id": id + "-knick-slash-window", "d": "M5.2 19.23 17 3.43Q17.28 3.05 17.74 2.99Q18.2 2.92 18.57 3.2Q18.95 3.48 19.01 3.94Q19.08 4.4 18.8 4.77L7 20.57Q6.72 20.95 6.26 21.01Q5.8 21.08 5.43 20.8Q5.05 20.52 4.99 20.06Q4.92 19.6 5.2 19.23Z"}), h("g", {"id": id + "-knick-slash-rear"}, h("use", {"href": "#" + id + "-knick-slash-window", "transform": "translate(0.07 0.27)", "fill": "#55555f"}), h("path", {"d": "M5.2 19.23 17 3.43Q17.28 3.05 17.74 2.99Q18.2 2.92 18.57 3.2Q18.95 3.48 19.01 3.94Q19.08 4.4 18.8 4.77L7 20.57Q6.72 20.95 6.26 21.01Q5.8 21.08 5.43 20.8Q5.05 20.52 4.99 20.06Q4.92 19.6 5.2 19.23Z", "fill": "url(#" + id + "-knick-slash-metal)", "stroke": "url(#" + id + "-knick-slash-bevel)", "strokeWidth": "0.19", "strokeLinejoin": "round"})), h("linearGradient", {"id": id + "-knick-slash-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-slash-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.1", "dy": "0.36"}), h("feGaussianBlur", {"stdDeviation": "0.26"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-slash-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-slash-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-slash-window", "fill": "black", "transform": "translate(0.13 0.2)"}))),
    h("g", {"filter": "url(#" + id + "-knick-slash-cast)"}, h("use", {"href": "#" + id + "-knick-slash-rear"}), h("use", {"href": "#" + id + "-knick-slash-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-slash-shoulder)"}))
  );
}
