// Generated from icons/ethernet.svg
import { createElement as h, useId } from "react";

export function Ethernet({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-ethernet-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-ethernet-steel", "gradientUnits": "userSpaceOnUse", "x1": "10", "y1": "3", "x2": "13", "y2": "20"}, h("stop", {"offset": "0", "stopColor": "#bbbbbf", "stopOpacity": "1"}), h("stop", {"offset": "0.35", "stopColor": "#88888d", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#56565c", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-ethernet-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("path", {"id": id + "-knick-ethernet-window", "d": "M4.8 4h14.4q2.8 0 2.8 2.8v10.4q0 2.8 -2.8 2.8h-14.4q-2.8 0 -2.8 -2.8v-10.4q0 -2.8 2.8 -2.8Z"}), h("g", {"id": id + "-knick-ethernet-rear"}, h("rect", {"x": "2", "y": "4", "width": "20", "height": "16", "rx": "2.8", "fill": "url(#" + id + "-knick-ethernet-steel)"}))),
    h("use", {"href": "#" + id + "-knick-ethernet-rear"}),
    h("path", {"d": "M5 7h14v7h-3v3H8v-3H5Z", "fill": "url(#" + id + "-knick-ethernet-graphite)"}),
    h("path", {"d": "M8 7v3m4-3v3m4-3v3", "fill": "none", "stroke": "url(#" + id + "-knick-ethernet-frost)", "strokeWidth": "1.6", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
