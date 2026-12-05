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
    h("defs", null, h("path", {"id": id + "-knick-music-note-2-window", "d": "M8.15 5.35 19.79 2.86V4.39Q20 4.65 20 5V14.5Q20 14.65 19.96 14.79C19.63 18.05 17.21 19.55 14.7 18.9C12.3 18.3 12.1 15.6 14 14.2C15.05 13.43 16.48 13.2 18 13.44V8.38L10 10.15V16.8Q10 17.16 9.78 17.42C9.25 20.31 6.97 21.61 4.6 21C2.2 20.4 2 17.7 3.9 16.3C4.97 15.52 6.44 15.29 8 15.55V7.2Q8 6.9 8.15 6.67Z"}), h("linearGradient", {"id": id + "-knick-music-note-2-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-music-note-2-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-music-note-2-rear", "href": "#" + id + "-knick-music-note-2-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-music-note-2-window", "fill": "url(#" + id + "-knick-music-note-2-face)", "stroke": "url(#" + id + "-knick-music-note-2-rim)", "strokeWidth": ".34"})
  );
}
