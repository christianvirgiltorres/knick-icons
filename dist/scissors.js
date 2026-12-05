// Generated from icons/scissors.svg
import { createElement as h, useId } from "react";

export function Scissors({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-scissors-mist", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#c9c9d0"}), h("stop", {"offset": ".48", "stopColor": "#aba9b3"}), h("stop", {"offset": "1", "stopColor": "#777782"})), h("linearGradient", {"id": id + "-knick-scissors-metal", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b6b6bc"}), h("stop", {"offset": ".48", "stopColor": "#85858e"}), h("stop", {"offset": "1", "stopColor": "#56565e"})), h("linearGradient", {"id": id + "-knick-scissors-glass", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "3", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#e4e4e8"}), h("stop", {"offset": ".48", "stopColor": "#c1c1c9"}), h("stop", {"offset": "1", "stopColor": "#9898a3"})), h("path", {"id": id + "-knick-scissors-window", "d": "M3.2 2.25Q5.84 3.35 8.63 6.13L15.1 13.61L15.99 14.68C16.44 14.48 16.93 14.37 17.45 14.37C19.43 14.37 21.03 15.97 21.03 17.95C21.03 19.93 19.43 21.53 17.45 21.53C15.47 21.53 13.87 19.93 13.87 17.95C13.87 17.29 14.05 16.68 14.35 16.15L7.22 8.12Q4.62 5.1 3.2 2.25ZM15.59 17.95C15.59 18.98 16.42 19.81 17.45 19.81C18.48 19.81 19.31 18.98 19.31 17.95C19.31 16.92 18.48 16.09 17.45 16.09C16.42 16.09 15.59 16.92 15.59 17.95Z"}), h("g", {"id": id + "-knick-scissors-rear"}, h("use", {"href": "#" + id + "-knick-scissors-window", "fill": "url(#" + id + "-knick-scissors-mist)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-scissors-rear"}),
    h("path", {"d": "M20.8 2.25Q18.16 3.35 15.37 6.13L8.9 13.61L8.01 14.68C7.56 14.48 7.07 14.37 6.55 14.37C4.57 14.37 2.97 15.97 2.97 17.95C2.97 19.93 4.57 21.53 6.55 21.53C8.53 21.53 10.13 19.93 10.13 17.95C10.13 17.29 9.95 16.68 9.65 16.15L16.78 8.12Q19.38 5.1 20.8 2.25ZM8.41 17.95C8.41 18.98 7.58 19.81 6.55 19.81C5.52 19.81 4.69 18.98 4.69 17.95C4.69 16.92 5.52 16.09 6.55 16.09C7.58 16.09 8.41 16.92 8.41 17.95Z", "fill": "url(#" + id + "-knick-scissors-metal)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.22", "strokeLinejoin": "round"}),
    h("path", {"d": "M11.15 11.55C11.15 12.01 11.52 12.38 11.98 12.38C12.44 12.38 12.81 12.01 12.81 11.55C12.81 11.09 12.44 10.72 11.98 10.72C11.52 10.72 11.15 11.09 11.15 11.55Z", "fill": "url(#" + id + "-knick-scissors-glass)", "stroke": "#f2f2f5", "strokeOpacity": ".48", "strokeWidth": "0.1", "strokeLinejoin": "round"})
  );
}
