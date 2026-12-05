// Generated from icons/printer.svg
import { createElement as h, useId } from "react";

export function Printer({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-printer-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-printer-steel", "gradientUnits": "userSpaceOnUse", "x1": "10", "y1": "3", "x2": "13", "y2": "20"}, h("stop", {"offset": "0", "stopColor": "#bbbbbf", "stopOpacity": "1"}), h("stop", {"offset": "0.35", "stopColor": "#88888d", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#56565c", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-printer-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-printer-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-printer-window", "d": "M7.4 13.6h9.2q1.4 0 1.4 1.4v4.9q0 1.4 -1.4 1.4h-9.2q-1.4 0 -1.4 -1.4v-4.9q0 -1.4 1.4 -1.4Z"}), h("g", {"id": id + "-knick-printer-rear"}, h("rect", {"x": "6", "y": "2.6", "width": "12", "height": "7", "rx": "1.2", "fill": "url(#" + id + "-knick-printer-steel)"}))),
    h("use", {"href": "#" + id + "-knick-printer-rear"}),
    h("rect", {"x": "2", "y": "7.5", "width": "20", "height": "10.5", "rx": "2.8", "fill": "url(#" + id + "-knick-printer-graphite)"}),
    h("rect", {"x": "6", "y": "13.6", "width": "12", "height": "7.7", "rx": "1.4", "fill": "url(#" + id + "-knick-printer-frost)", "stroke": "url(#" + id + "-knick-printer-edge)", "strokeWidth": ".65"}),
    h("path", {"d": "M8.7 17.2h6.6", "fill": "none", "stroke": "url(#" + id + "-knick-printer-graphite)", "strokeWidth": "1.25", "strokeLinecap": "round", "strokeLinejoin": "round"}),
    h("circle", {"cx": "18.2", "cy": "10.8", "r": "1", "fill": "white"})
  );
}
