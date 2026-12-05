// Generated from icons/dashboard.svg
import { createElement as h, useId } from "react";

export function Dashboard({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-dashboard-mist", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#c9c9d0"}), h("stop", {"offset": ".48", "stopColor": "#aba9b3"}), h("stop", {"offset": "1", "stopColor": "#777782"})), h("linearGradient", {"id": id + "-knick-dashboard-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("path", {"id": id + "-knick-dashboard-window", "d": "M14.93 10.7H19.65Q21.5 10.7 21.5 12.55V19.65Q21.5 21.5 19.65 21.5H14.93Q13.08 21.5 13.08 19.65V12.55Q13.08 10.7 14.93 10.7ZM4.35 2.5H9.07Q10.92 2.5 10.92 4.35V11.45Q10.92 13.3 9.07 13.3H4.35Q2.5 13.3 2.5 11.45V4.35Q2.5 2.5 4.35 2.5Z"}), h("g", {"id": id + "-knick-dashboard-rear"}, h("use", {"href": "#" + id + "-knick-dashboard-window", "fill": "url(#" + id + "-knick-dashboard-mist)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-dashboard-rear"}),
    h("path", {"d": "M4.17 15.4H9.25Q10.92 15.4 10.92 17.07V19.83Q10.92 21.5 9.25 21.5H4.17Q2.5 21.5 2.5 19.83V17.07Q2.5 15.4 4.17 15.4ZM14.75 2.5H19.83Q21.5 2.5 21.5 4.17V6.93Q21.5 8.6 19.83 8.6H14.75Q13.08 8.6 13.08 6.93V4.17Q13.08 2.5 14.75 2.5Z", "fill": "url(#" + id + "-knick-dashboard-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"})
  );
}
