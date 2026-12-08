// Generated from icons/italic.svg
import { createElement as h, useId } from "react";

export function Italic({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-italic-window", "d": "M10 3.1H18Q18.58 3.1 18.99 3.51Q19.4 3.92 19.4 4.5Q19.4 5.08 18.99 5.49Q18.58 5.9 18 5.9H15.76L11.23 18.1H14Q14.58 18.1 14.99 18.51Q15.4 18.92 15.4 19.5Q15.4 20.08 14.99 20.49Q14.58 20.9 14 20.9H6Q5.42 20.9 5.01 20.49Q4.6 20.08 4.6 19.5Q4.6 18.92 5.01 18.51Q5.42 18.1 6 18.1H8.24L12.77 5.9H10Q9.42 5.9 9.01 5.49Q8.6 5.08 8.6 4.5Q8.6 3.92 9.01 3.51Q9.42 3.1 10 3.1Z"}), h("linearGradient", {"id": id + "-knick-italic-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-italic-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-italic-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.12", "dy": "0.41"}), h("feGaussianBlur", {"stdDeviation": "0.29"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-italic-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-italic-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-italic-window", "fill": "black", "transform": "translate(0.14 0.22)"}))),
    h("g", {"filter": "url(#" + id + "-knick-italic-cast)"}, h("use", {"id": id + "-knick-italic-rear", "href": "#" + id + "-knick-italic-window", "transform": "translate(0.08 0.37)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-italic-window", "fill": "url(#" + id + "-knick-italic-face)", "stroke": "url(#" + id + "-knick-italic-bevel)", "strokeWidth": "0.27", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-italic-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-italic-shoulder)"}))
  );
}
