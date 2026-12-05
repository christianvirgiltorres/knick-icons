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
    h("defs", null, h("linearGradient", {"id": id + "-knick-sidebar-right-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("linearGradient", {"id": id + "-knick-sidebar-right-glass", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#e4e4e8"}), h("stop", {"offset": ".48", "stopColor": "#c1c1c9"}), h("stop", {"offset": "1", "stopColor": "#9898a3"})), h("path", {"id": id + "-knick-sidebar-right-window", "d": "M15.2 18.15V5.85H18.9Q20.05 5.85 20.05 7V17Q20.05 18.15 18.9 18.15H15.2Z"}), h("g", {"id": id + "-knick-sidebar-right-rear"}, h("path", {"d": "M5.05 4.05H18.95Q21.85 4.05 21.85 6.95V17.05Q21.85 19.95 18.95 19.95H5.05Q2.15 19.95 2.15 17.05V6.95Q2.15 4.05 5.05 4.05ZM5.1 5.85Q3.95 5.85 3.95 7V17Q3.95 18.15 5.1 18.15H18.9Q20.05 18.15 20.05 17V7Q20.05 5.85 18.9 5.85Z", "fill": "url(#" + id + "-knick-sidebar-right-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-sidebar-right-rear"}),
    h("use", {"href": "#" + id + "-knick-sidebar-right-window", "fill": "url(#" + id + "-knick-sidebar-right-glass)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.12", "strokeLinejoin": "round"})
  );
}
