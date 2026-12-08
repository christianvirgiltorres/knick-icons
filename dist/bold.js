// Generated from icons/bold.svg
import { createElement as h, useId } from "react";

export function Bold({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-bold-window", "d": "M7 2.9H12.6Q15.24 2.9 16.89 4.42Q18.48 5.88 18.48 8Q18.48 9.89 17.22 11.25Q17.41 11.39 17.58 11.54Q19.45 13.14 19.45 15.5Q19.45 17.86 17.58 19.46Q15.67 21.1 12.6 21.1H7Q6.34 21.1 5.87 20.63Q5.4 20.16 5.4 19.5V4.5Q5.4 3.84 5.87 3.37Q6.34 2.9 7 2.9ZM8.6 13.1V17.9H12.6Q16.25 17.9 16.25 15.5Q16.25 13.1 12.6 13.1H8.6ZM12.6 9.9Q15.27 9.9 15.27 8Q15.27 6.1 12.6 6.1H8.6V9.9H12.6Z"}), h("linearGradient", {"id": id + "-knick-bold-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-bold-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-bold-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.14", "dy": "0.48"}), h("feGaussianBlur", {"stdDeviation": "0.36"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-bold-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-bold-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-bold-window", "fill": "black", "transform": "translate(0.16 0.26)"}))),
    h("g", {"filter": "url(#" + id + "-knick-bold-cast)"}, h("use", {"id": id + "-knick-bold-rear", "href": "#" + id + "-knick-bold-window", "transform": "translate(0.1 0.42)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-bold-window", "fill": "url(#" + id + "-knick-bold-face)", "stroke": "url(#" + id + "-knick-bold-bevel)", "strokeWidth": "0.31", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-bold-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-bold-shoulder)"}))
  );
}
