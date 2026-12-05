// Generated from icons/server.svg
import { createElement as h, useId } from "react";

export function Server({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-server-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-server-steel", "gradientUnits": "userSpaceOnUse", "x1": "10", "y1": "3", "x2": "13", "y2": "20"}, h("stop", {"offset": "0", "stopColor": "#bbbbbf", "stopOpacity": "1"}), h("stop", {"offset": "0.35", "stopColor": "#88888d", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#56565c", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-server-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("path", {"id": id + "-knick-server-window", "d": "M5.4 3.5h13.2q2.4 0 2.4 2.4v2.9q0 2.4 -2.4 2.4h-13.2q-2.4 0 -2.4 -2.4v-2.9q0 -2.4 2.4 -2.4Z"}), h("g", {"id": id + "-knick-server-rear"}, h("rect", {"x": "3", "y": "3.5", "width": "18", "height": "7.7", "rx": "2.4", "fill": "url(#" + id + "-knick-server-steel)"}))),
    h("use", {"href": "#" + id + "-knick-server-rear"}),
    h("rect", {"x": "3", "y": "12.8", "width": "18", "height": "7.7", "rx": "2.4", "fill": "url(#" + id + "-knick-server-graphite)"}),
    h("path", {"d": "M6 7.3h6m-6 9.3h6", "fill": "none", "stroke": "url(#" + id + "-knick-server-frost)", "strokeWidth": "1.6", "strokeLinecap": "round", "strokeLinejoin": "round"}),
    h("circle", {"cx": "17", "cy": "7.3", "r": "1.2", "fill": "white"}),
    h("circle", {"cx": "17", "cy": "16.6", "r": "1.2", "fill": "white"})
  );
}
