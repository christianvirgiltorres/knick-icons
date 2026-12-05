// Generated from icons/volume-on.svg
import { createElement as h, useId } from "react";

export function VolumeOn({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-volume-on-smoke", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#95959e"}), h("stop", {"offset": ".48", "stopColor": "#707079"}), h("stop", {"offset": "1", "stopColor": "#484851"})), h("linearGradient", {"id": id + "-knick-volume-on-glass", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#e4e4e8"}), h("stop", {"offset": ".48", "stopColor": "#c1c1c9"}), h("stop", {"offset": "1", "stopColor": "#9898a3"})), h("linearGradient", {"id": id + "-knick-volume-on-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("path", {"id": id + "-knick-volume-on-window", "d": "M6.84 9.33 11.7 5.2Q12.52 4.47 12.52 5.59V18.49Q12.52 19.59 11.7 18.89L6.84 14.76V9.33Z"}), h("g", {"id": id + "-knick-volume-on-rear"}, h("path", {"d": "M3.55 9H6.65L11.75 4.64Q13.12 3.51 13.12 5.24V18.76Q13.12 20.46 11.75 19.35L6.65 15H3.55Q2.3 15 2.3 13.75V10.25Q2.3 9 3.55 9Z", "fill": "url(#" + id + "-knick-volume-on-smoke)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-volume-on-rear"}),
    h("use", {"href": "#" + id + "-knick-volume-on-window", "fill": "url(#" + id + "-knick-volume-on-glass)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.13", "strokeLinejoin": "round"}),
    h("path", {"d": "M20.11 5.09Q25.59 12 20.11 18.91Q19.86 19.22 19.46 19.27Q19.06 19.31 18.74 19.06Q18.43 18.81 18.38 18.41Q18.34 18.01 18.59 17.69Q23.11 12 18.59 6.31Q18.34 5.99 18.38 5.59Q18.43 5.19 18.74 4.94Q19.06 4.69 19.46 4.73Q19.86 4.78 20.11 5.09ZM16.86 8.14Q19.95 12 16.86 15.86Q16.61 16.17 16.21 16.22Q15.81 16.26 15.49 16.01Q15.18 15.76 15.13 15.36Q15.09 14.96 15.34 14.64Q17.45 12 15.34 9.36Q15.09 9.04 15.13 8.64Q15.18 8.24 15.49 7.99Q15.81 7.74 16.21 7.78Q16.61 7.83 16.86 8.14Z", "fill": "url(#" + id + "-knick-volume-on-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"})
  );
}
