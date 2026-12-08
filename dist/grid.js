// Generated from icons/grid.svg
import { createElement as h, useId } from "react";

export function Grid({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-grid-window", "d": "M4.9 2.8H8.4Q10.5 2.8 10.5 4.9V8.4Q10.5 10.5 8.4 10.5H4.9Q2.8 10.5 2.8 8.4V4.9Q2.8 2.8 4.9 2.8ZM15.5 2.8H19Q21.1 2.8 21.1 4.9V8.4Q21.1 10.5 19 10.5H15.5Q13.4 10.5 13.4 8.4V4.9Q13.4 2.8 15.5 2.8ZM4.9 13.4H8.4Q10.5 13.4 10.5 15.5V19Q10.5 21.1 8.4 21.1H4.9Q2.8 21.1 2.8 19V15.5Q2.8 13.4 4.9 13.4ZM15.5 13.4H19Q21.1 13.4 21.1 15.5V19Q21.1 21.1 19 21.1H15.5Q13.4 21.1 13.4 19V15.5Q13.4 13.4 15.5 13.4Z"}), h("linearGradient", {"id": id + "-knick-grid-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-grid-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-grid-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.11", "dy": "0.37"}), h("feGaussianBlur", {"stdDeviation": "0.28"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.22"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-grid-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-grid-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-grid-window", "fill": "black", "transform": "translate(0.16 0.27)"}))),
    h("g", {"filter": "url(#" + id + "-knick-grid-cast)"}, h("use", {"id": id + "-knick-grid-rear", "href": "#" + id + "-knick-grid-window", "transform": "translate(0.07 0.43)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-grid-window", "fill": "url(#" + id + "-knick-grid-face)", "stroke": "url(#" + id + "-knick-grid-bevel)", "strokeWidth": "0.24", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-grid-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-grid-shoulder)"}))
  );
}
