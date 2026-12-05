// Generated from icons/hand.svg
import { createElement as h, useId } from "react";

export function Hand({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-hand-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("path", {"id": id + "-knick-hand-window", "d": "M8.9 20.6C7.4 19.52 6.28 17.9 5.28 16.38L2.49 12C1.79 10.82 2.96 9.46 4.11 10.21L7.33 12.94C7.83 13.37 8.19 13.07 8.05 12.43L5.98 5.8C5.44 4.11 7.64 3.4 8.27 4.95L10.39 10.3C10.58 10.73 10.92 10.61 10.87 10.19L9.85 3.38C9.58 1.64 11.97 1.27 12.29 3.01L13.49 9.61C13.57 10.04 13.91 10.01 13.92 9.59L14.08 4.08C14.12 2.38 16.41 2.36 16.45 4.05L16.57 10.33C16.58 10.73 16.9 10.8 17.02 10.39L17.95 6.92C18.4 5.34 20.54 5.89 20.24 7.45L19.23 13.87C18.97 15.97 18.45 17.68 17.25 19.45C16.82 20.13 16.63 20.57 16.53 21.41Q12.57 22.64 9.32 20.6H8.9Z"}), h("g", {"id": id + "-knick-hand-rear"}, h("use", {"href": "#" + id + "-knick-hand-window", "fill": "url(#" + id + "-knick-hand-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-hand-rear"}),
    h("path", {"d": "M4.29 11.21Q6.26 12.59 7.57 14.96Q7.64 15.09 7.62 15.18Q7.59 15.28 7.46 15.35Q7.21 15.49 7.07 15.24Q5.82 12.99 3.95 11.69Q3.72 11.52 3.88 11.28Q3.97 11.17 4.07 11.15Q4.17 11.13 4.29 11.21Z", "fill": "#c9c9d0"})
  );
}
