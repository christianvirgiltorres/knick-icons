// Generated from icons/more.svg
import { createElement as h, useId } from "react";

export function More({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-more-window", "d": "M17.4 12C17.4 10.78 18.38 9.8 19.6 9.8C20.82 9.8 21.8 10.78 21.8 12C21.8 13.22 20.82 14.2 19.6 14.2C18.38 14.2 17.4 13.22 17.4 12ZM2.2 12C2.2 10.78 3.18 9.8 4.4 9.8C5.62 9.8 6.6 10.78 6.6 12C6.6 13.22 5.62 14.2 4.4 14.2C3.18 14.2 2.2 13.22 2.2 12ZM9.8 12C9.8 10.78 10.78 9.8 12 9.8C13.22 9.8 14.2 10.78 14.2 12C14.2 13.22 13.22 14.2 12 14.2C10.78 14.2 9.8 13.22 9.8 12Z"}), h("linearGradient", {"id": id + "-knick-more-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-more-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-more-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.1", "dy": "0.36"}), h("feGaussianBlur", {"stdDeviation": "0.25"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-more-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-more-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-more-window", "fill": "black", "transform": "translate(0.13 0.19)"}))),
    h("g", {"filter": "url(#" + id + "-knick-more-cast)"}, h("use", {"id": id + "-knick-more-rear", "href": "#" + id + "-knick-more-window", "transform": "translate(0.07 0.34)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-more-window", "fill": "url(#" + id + "-knick-more-face)", "stroke": "url(#" + id + "-knick-more-bevel)", "strokeWidth": "0.25", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-more-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-more-shoulder)"}))
  );
}
