// Generated from icons/volume-off.svg
import { createElement as h, useId } from "react";

export function VolumeOff({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-volume-off-smoke", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#95959e"}), h("stop", {"offset": ".48", "stopColor": "#707079"}), h("stop", {"offset": "1", "stopColor": "#484851"})), h("linearGradient", {"id": id + "-knick-volume-off-glass", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#e4e4e8"}), h("stop", {"offset": ".48", "stopColor": "#c1c1c9"}), h("stop", {"offset": "1", "stopColor": "#9898a3"})), h("linearGradient", {"id": id + "-knick-volume-off-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("path", {"id": id + "-knick-volume-off-window", "d": "M6.84 9.33 11.7 5.2Q12.52 4.47 12.52 5.59V18.49Q12.52 19.59 11.7 18.89L6.84 14.76V9.33Z"}), h("g", {"id": id + "-knick-volume-off-rear"}, h("path", {"d": "M3.55 9H6.65L11.75 4.64Q13.12 3.51 13.12 5.24V18.76Q13.12 20.46 11.75 19.35L6.65 15H3.55Q2.3 15 2.3 13.75V10.25Q2.3 9 3.55 9Z", "fill": "url(#" + id + "-knick-volume-off-smoke)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-volume-off-rear"}),
    h("use", {"href": "#" + id + "-knick-volume-off-window", "fill": "url(#" + id + "-knick-volume-off-glass)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.13", "strokeLinejoin": "round"}),
    h("path", {"d": "M17.09 8.96 18.75 10.62 20.41 8.96Q20.7 8.67 21.1 8.67Q21.5 8.67 21.79 8.96Q22.07 9.25 22.07 9.65Q22.07 10.05 21.79 10.34L20.13 12L21.79 13.66Q22.07 13.95 22.07 14.35Q22.07 14.75 21.79 15.04Q21.5 15.32 21.1 15.32Q20.7 15.32 20.41 15.04L18.75 13.38L17.09 15.04Q16.8 15.32 16.4 15.32Q16 15.32 15.71 15.04Q15.42 14.75 15.42 14.35Q15.42 13.95 15.71 13.66L17.37 12L15.71 10.34Q15.42 10.05 15.42 9.65Q15.42 9.25 15.71 8.96Q16 8.67 16.4 8.67Q16.8 8.67 17.09 8.96Z", "fill": "url(#" + id + "-knick-volume-off-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"})
  );
}
