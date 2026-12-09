// Generated from icons/repeat.svg
import { createElement as h, useId } from "react";

export function Repeat({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-repeat-window", "d": "M15.65 2.65Q15.65 1.92 16.25 2.4L20.62 5.96Q21.2 6.45 20.62 6.94L16.25 10.51Q15.65 10.99 15.65 10.25V7.74H8.4Q5.1 7.74 5.1 11V12.2Q5.1 13.37 3.94 13.37Q2.77 13.37 2.77 12.2V11Q2.77 5.35 8.4 5.35H15.65ZM8.35 21.35Q8.35 22.08 7.75 21.6L3.38 18.04Q2.8 17.55 3.38 17.06L7.75 13.49Q8.35 13.01 8.35 13.75V16.26H15.6Q18.9 16.26 18.9 13V11.8Q18.9 10.63 20.06 10.63Q21.23 10.63 21.23 11.8V13Q21.23 18.65 15.6 18.65H8.35Z"}), h("linearGradient", {"id": id + "-knick-repeat-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-repeat-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-repeat-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.16", "dy": "0.54"}), h("feGaussianBlur", {"stdDeviation": "0.41"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-repeat-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-repeat-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-repeat-window", "fill": "black", "transform": "translate(0.17 0.29)"}))),
    h("g", {"filter": "url(#" + id + "-knick-repeat-cast)"}, h("use", {"id": id + "-knick-repeat-rear", "href": "#" + id + "-knick-repeat-window", "transform": "translate(0.11 0.45)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-repeat-window", "fill": "url(#" + id + "-knick-repeat-face)", "stroke": "url(#" + id + "-knick-repeat-bevel)", "strokeWidth": "0.34", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-repeat-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-repeat-shoulder)"}))
  );
}
