// Generated from icons/sidebar-right.svg
import { createElement as h, useId } from "react";

export function SidebarRight({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-sidebar-right-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-sidebar-right-steel", "gradientUnits": "userSpaceOnUse", "x1": "10", "y1": "3", "x2": "13", "y2": "20"}, h("stop", {"offset": "0", "stopColor": "#bbbbbf", "stopOpacity": "1"}), h("stop", {"offset": "0.35", "stopColor": "#88888d", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#56565c", "stopOpacity": "1"})), h("path", {"id": id + "-knick-sidebar-right-window", "d": "M4.8 5.6h14.4q1.2 0 1.2 1.2v10.4q0 1.2 -1.2 1.2h-14.4q-1.2 0 -1.2 -1.2v-10.4q0 -1.2 1.2 -1.2Z"}), h("g", {"id": id + "-knick-sidebar-right-rear"}, h("rect", {"x": "2", "y": "4", "width": "20", "height": "16", "rx": "2.6", "fill": "url(#" + id + "-knick-sidebar-right-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-sidebar-right-rear"}),
    h("rect", {"x": "3.6", "y": "5.6", "width": "16.8", "height": "12.8", "rx": "1.2", "fill": "#f4f4f5"}),
    h("rect", {"x": "14.7", "y": "5.6", "width": "5.7", "height": "12.8", "rx": "1.1", "fill": "url(#" + id + "-knick-sidebar-right-steel)"})
  );
}
