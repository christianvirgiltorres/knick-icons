// Generated from icons/music-note-2.svg
import { createElement as h, useId } from "react";

export function MusicNote2({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-music-note-2-window", "d": "M8.15 5.35 19.79 2.86V4.39Q20 4.65 20 5V14.5Q20 14.65 19.96 14.79C19.63 18.05 17.21 19.55 14.7 18.9C12.3 18.3 12.1 15.6 14 14.2C15.05 13.43 16.48 13.2 18 13.44V8.38L10 10.15V16.8Q10 17.16 9.78 17.42C9.25 20.31 6.97 21.61 4.6 21C2.2 20.4 2 17.7 3.9 16.3C4.97 15.52 6.44 15.29 8 15.55V7.2Q8 6.9 8.15 6.67Z"}), h("linearGradient", {"id": id + "-knick-music-note-2-face", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#c6c6ce"}), h("stop", {"offset": "0.27", "stopColor": "#a5a5af"}), h("stop", {"offset": "0.66", "stopColor": "#81818d"}), h("stop", {"offset": "1", "stopColor": "#60606b"})), h("linearGradient", {"id": id + "-knick-music-note-2-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-music-note-2-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.13", "dy": "0.46"}), h("feGaussianBlur", {"stdDeviation": "0.34"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("mask", {"id": id + "-knick-music-note-2-shoulder", "maskUnits": "userSpaceOnUse", "x": "0", "y": "0", "width": "24", "height": "24"}, h("use", {"href": "#" + id + "-knick-music-note-2-window", "fill": "white"}), h("use", {"href": "#" + id + "-knick-music-note-2-window", "fill": "black", "transform": "translate(0.15 0.25)"}))),
    h("g", {"filter": "url(#" + id + "-knick-music-note-2-cast)"}, h("use", {"id": id + "-knick-music-note-2-rear", "href": "#" + id + "-knick-music-note-2-window", "transform": "translate(0.09 0.4)", "fill": "#55555f"}), h("use", {"href": "#" + id + "-knick-music-note-2-window", "fill": "url(#" + id + "-knick-music-note-2-face)", "stroke": "url(#" + id + "-knick-music-note-2-bevel)", "strokeWidth": "0.3", "strokeLinejoin": "round"}), h("use", {"href": "#" + id + "-knick-music-note-2-window", "fill": "#f4f4f8", "opacity": ".56", "mask": "url(#" + id + "-knick-music-note-2-shoulder)"}))
  );
}
