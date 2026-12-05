// Generated from icons/strikethrough.svg
import { createElement as h, useId } from "react";

export function Strikethrough({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-strikethrough-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("linearGradient", {"id": id + "-knick-strikethrough-smoke", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#95959e"}), h("stop", {"offset": ".48", "stopColor": "#707079"}), h("stop", {"offset": "1", "stopColor": "#484851"})), h("path", {"id": id + "-knick-strikethrough-window", "d": "M16.07 6.62Q14.67 4.29 11.08 4.46Q7.87 4.62 7.8 6.64Q7.8 6.67 7.8 6.69Q7.68 8.3 12.6 9.92Q12.98 10.05 13.18 10.11Q13.45 10.2 13.71 10.3H7.71Q5.26 8.65 5.4 6.54Q5.57 2.33 10.97 2.06Q15.98 1.82 18.13 5.38Q18.38 5.81 18.26 6.29Q18.15 6.77 17.72 7.03Q17.29 7.28 16.81 7.16Q16.33 7.05 16.07 6.62ZM18.07 13.45Q18.97 15.02 18.47 17.08Q17.55 21.11 12.35 21.39Q7.31 21.67 4.93 17.89Q4.67 17.47 4.78 16.98Q4.89 16.5 5.31 16.23Q5.73 15.97 6.22 16.08Q6.7 16.19 6.97 16.61Q8.59 19.2 12.22 19Q15.61 18.81 16.13 16.52Q16.58 14.7 14.71 13.45H18.07Z"}), h("g", {"id": id + "-knick-strikethrough-rear"}, h("use", {"href": "#" + id + "-knick-strikethrough-window", "fill": "url(#" + id + "-knick-strikethrough-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-strikethrough-rear"}),
    h("path", {"d": "M3.4 11.05H20.6Q21.2 11.05 21.2 11.65V12.05Q21.2 12.65 20.6 12.65H3.4Q2.8 12.65 2.8 12.05V11.65Q2.8 11.05 3.4 11.05Z", "fill": "url(#" + id + "-knick-strikethrough-smoke)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"})
  );
}
