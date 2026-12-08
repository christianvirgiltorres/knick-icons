// Generated from icons/camera.svg
import { createElement as h, useId } from "react";

export function Camera({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-camera-rear", "d": "M4.5 6.48h3.14l1.42-2.21q.65-.98 1.87-.98h3.26q1.2 0 1.8 1.08l1.06 2.11h2.28q2.57 0 2.57 2.62v8.43q0 2.68-2.57 2.68H4.5q-2.55 0-2.55-2.68V9.1q0-2.62 2.55-2.62Z"}), h("path", {"id": id + "-knick-camera-window", "d": "M7.48 12.85a5.22 5.22 0 1 0 10.44 0a5.22 5.22 0 1 0 -10.44 0Z"}), h("linearGradient", {"id": id + "-knick-camera-shell", "x1": ".28", "y1": "0", "x2": ".65", "y2": "1"}, h("stop", {"stopColor": "#919198"}), h("stop", {"offset": ".24", "stopColor": "#77777f"}), h("stop", {"offset": ".72", "stopColor": "#595961"}), h("stop", {"offset": "1", "stopColor": "#414149"})), h("linearGradient", {"id": id + "-knick-camera-seam", "x1": ".22", "y1": "0", "x2": ".6", "y2": "1"}, h("stop", {"stopColor": "#c8c8ce"}), h("stop", {"offset": ".45", "stopColor": "#919198"}), h("stop", {"offset": ".88", "stopColor": "#4c4c54"}), h("stop", {"offset": "1", "stopColor": "#383840"})), h("linearGradient", {"id": id + "-knick-camera-ring", "x1": ".22", "y1": "0", "x2": ".76", "y2": "1"}, h("stop", {"stopColor": "#f5f5f7"}), h("stop", {"offset": ".23", "stopColor": "#d9d9df"}), h("stop", {"offset": ".52", "stopColor": "#bebec6"}), h("stop", {"offset": ".82", "stopColor": "#92929c"}), h("stop", {"offset": "1", "stopColor": "#aaaab3"})), h("linearGradient", {"id": id + "-knick-camera-socket", "x1": ".24", "y1": ".04", "x2": ".8", "y2": ".94"}, h("stop", {"stopColor": "#3c3c46"}), h("stop", {"offset": ".53", "stopColor": "#757580"}), h("stop", {"offset": "1", "stopColor": "#eeeef2"})), h("radialGradient", {"id": id + "-knick-camera-face-glass", "cx": ".34", "cy": ".23", "r": ".88"}, h("stop", {"stopColor": "#8a8a97"}), h("stop", {"offset": ".37", "stopColor": "#5f5f6c"}), h("stop", {"offset": ".72", "stopColor": "#373741"}), h("stop", {"offset": "1", "stopColor": "#565660"})), h("filter", {"id": id + "-knick-camera-soft", "filterUnits": "userSpaceOnUse", "x": "0", "y": "1", "width": "24", "height": "22", "colorInterpolationFilters": "sRGB"}, h("feGaussianBlur", {"stdDeviation": ".46"}))),
    h("use", {"href": "#" + id + "-knick-camera-rear", "transform": "translate(.21 .71)", "fill": "#14141d", "opacity": ".26", "filter": "url(#" + id + "-knick-camera-soft)"}),
    h("use", {"href": "#" + id + "-knick-camera-rear", "transform": "translate(0 .23)", "fill": "#3e3e45"}),
    h("use", {"href": "#" + id + "-knick-camera-rear", "fill": "url(#" + id + "-knick-camera-shell)", "stroke": "url(#" + id + "-knick-camera-seam)", "strokeWidth": ".26"}),
    h("use", {"href": "#" + id + "-knick-camera-window", "transform": "translate(.2 .68)", "fill": "#1c1c24", "opacity": ".75", "filter": "url(#" + id + "-knick-camera-soft)"}),
    h("use", {"href": "#" + id + "-knick-camera-window", "transform": "translate(.07 .25)", "fill": "#676773"}),
    h("use", {"href": "#" + id + "-knick-camera-window", "fill": "url(#" + id + "-knick-camera-ring)", "stroke": "url(#" + id + "-knick-camera-ring)", "strokeWidth": ".16"}),
    h("circle", {"cx": "12.7", "cy": "12.85", "r": "3.42", "fill": "url(#" + id + "-knick-camera-socket)"}),
    h("circle", {"cx": "12.7", "cy": "12.85", "r": "2.96", "fill": "url(#" + id + "-knick-camera-face-glass)"}),
    h("path", {"d": "M10.62 12.23c.22-.75.77-1.27 1.49-1.43", "fill": "none", "stroke": "#ededf3", "strokeWidth": ".39", "strokeLinecap": "round", "opacity": ".78"}),
    h("circle", {"cx": "18.72", "cy": "8.5", "r": ".78", "fill": "#42424b"}),
    h("circle", {"cx": "18.67", "cy": "8.41", "r": ".61", "fill": "#d6d6dc"})
  );
}
