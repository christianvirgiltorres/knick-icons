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
    h("defs", null, h("linearGradient", {"id": id + "-knick-sidebar-right-metal", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#d4d4da"}), h("stop", {"offset": "0.27", "stopColor": "#aaaab4"}), h("stop", {"offset": "0.66", "stopColor": "#82828e"}), h("stop", {"offset": "1", "stopColor": "#555561"})), h("linearGradient", {"id": id + "-knick-sidebar-right-face-glass", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#e2e2e8"}), h("stop", {"offset": "0.27", "stopColor": "#c6c6d0"}), h("stop", {"offset": "0.66", "stopColor": "#aaaab4"}), h("stop", {"offset": "1", "stopColor": "#858591"})), h("path", {"id": id + "-knick-sidebar-right-window", "d": "M15.2 18.15V5.85H18.9Q20.05 5.85 20.05 7V17Q20.05 18.15 18.9 18.15H15.2Z"}), h("g", {"id": id + "-knick-sidebar-right-rear"}, h("path", {"d": "M5.05 4.05H18.95Q21.85 4.05 21.85 6.95V17.05Q21.85 19.95 18.95 19.95H5.05Q2.15 19.95 2.15 17.05V6.95Q2.15 4.05 5.05 4.05ZM5.1 5.85Q3.95 5.85 3.95 7V17Q3.95 18.15 5.1 18.15H18.9Q20.05 18.15 20.05 17V7Q20.05 5.85 18.9 5.85Z", "fill": "url(#" + id + "-knick-sidebar-right-metal)", "stroke": "url(#" + id + "-knick-sidebar-right-bevel)", "strokeWidth": "0.19", "strokeLinejoin": "round"})), h("linearGradient", {"id": id + "-knick-sidebar-right-bevel", "x1": ".15", "y1": "0", "x2": ".7", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#fafafd", "stopOpacity": "0.93"}), h("stop", {"offset": "0.31", "stopColor": "#e5e5ec", "stopOpacity": "0.64"}), h("stop", {"offset": "0.7", "stopColor": "#898995", "stopOpacity": "0.55"}), h("stop", {"offset": "1", "stopColor": "#575763", "stopOpacity": "0.82"})), h("filter", {"id": id + "-knick-sidebar-right-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.15", "dy": "0.52"}), h("feGaussianBlur", {"stdDeviation": "0.39"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"})))),
    h("g", {"filter": "url(#" + id + "-knick-sidebar-right-cast)"}, h("use", {"href": "#" + id + "-knick-sidebar-right-rear"}), h("use", {"href": "#" + id + "-knick-sidebar-right-window", "fill": "url(#" + id + "-knick-sidebar-right-face-glass)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.12", "strokeLinejoin": "round"}))
  );
}
