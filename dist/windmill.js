// Generated from icons/windmill.svg
import { createElement as h, useId } from "react";

export function Windmill({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-windmill-glass", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#e4e4e8"}), h("stop", {"offset": ".48", "stopColor": "#c1c1c9"}), h("stop", {"offset": "1", "stopColor": "#9898a3"})), h("linearGradient", {"id": id + "-knick-windmill-smoke", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#95959e"}), h("stop", {"offset": ".48", "stopColor": "#707079"}), h("stop", {"offset": "1", "stopColor": "#484851"})), h("linearGradient", {"id": id + "-knick-windmill-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("linearGradient", {"id": id + "-knick-windmill-mist", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#c9c9d0"}), h("stop", {"offset": ".48", "stopColor": "#aba9b3"}), h("stop", {"offset": "1", "stopColor": "#777782"})), h("path", {"id": id + "-knick-windmill-window", "d": "M9.45 10.4H14.5L16.95 21.15Q11.98 22.25 7.03 21.15L9.45 10.4Z"}), h("g", {"id": id + "-knick-windmill-rear"}, h("use", {"href": "#" + id + "-knick-windmill-window", "fill": "url(#" + id + "-knick-windmill-glass)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-windmill-rear"}),
    h("path", {"d": "M11.88 17.8H12.17Q13.05 17.8 13.05 18.68V20.57Q13.05 21.45 12.17 21.45H11.88Q11 21.45 11 20.57V18.68Q11 17.8 11.88 17.8Z", "fill": "url(#" + id + "-knick-windmill-smoke)"}),
    h("path", {"d": "M11.28 10.22 4.95 6.98Q4.43 6.71 4.67 6.2L5.82 3.93L10.57 7.46L10.12 8.41L11.83 9.33L15.07 3Q15.34 2.48 15.85 2.72L18.12 3.87L14.59 8.62L13.64 8.17L12.72 9.88L19.05 13.12Q19.57 13.39 19.33 13.9L18.18 16.17L13.43 12.64L13.88 11.69L12.17 10.77L8.93 17.1Q8.66 17.62 8.15 17.38L5.88 16.23L9.41 11.48L10.36 11.93L11.28 10.22ZM11.99 9.99 11.94 10.06 12.01 10.11 12.06 10.04 11.99 9.99Z", "fill": "url(#" + id + "-knick-windmill-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}),
    h("path", {"d": "M10.86 10.05C10.86 10.68 11.37 11.19 12 11.19C12.63 11.19 13.14 10.68 13.14 10.05C13.14 9.42 12.63 8.91 12 8.91C11.37 8.91 10.86 9.42 10.86 10.05Z", "fill": "url(#" + id + "-knick-windmill-mist)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"})
  );
}
