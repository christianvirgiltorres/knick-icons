// Generated from icons/paste.svg
import { createElement as h, useId } from "react";

export function Paste({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-paste-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-paste-steel", "gradientUnits": "userSpaceOnUse", "x1": "10", "y1": "3", "x2": "13", "y2": "20"}, h("stop", {"offset": "0", "stopColor": "#bbbbbf", "stopOpacity": "1"}), h("stop", {"offset": "0.35", "stopColor": "#88888d", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#56565c", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-paste-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-paste-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-paste-window", "d": "M11.7 9.4h7.2q1.7 0 1.7 1.7v8.6q0 1.7 -1.7 1.7h-7.2q-1.7 0 -1.7 -1.7v-8.6q0 -1.7 1.7 -1.7Z"}), h("g", {"id": id + "-knick-paste-rear"}, h("rect", {"x": "3.3", "y": "4.8", "width": "12", "height": "15.7", "rx": "2.1", "fill": "url(#" + id + "-knick-paste-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-paste-rear"}),
    h("rect", {"x": "6.5", "y": "2.8", "width": "6.3", "height": "4.1", "rx": "1.5", "fill": "url(#" + id + "-knick-paste-steel)"}),
    h("rect", {"x": "10", "y": "9.4", "width": "10.6", "height": "12", "rx": "1.7", "fill": "url(#" + id + "-knick-paste-frost)", "stroke": "url(#" + id + "-knick-paste-edge)", "strokeWidth": ".65"}),
    h("path", {"d": "M12.7 13.4h5.4m-5.4 3h3.6", "fill": "none", "stroke": "url(#" + id + "-knick-paste-graphite)", "strokeWidth": "1.4", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
