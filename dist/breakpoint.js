// Generated from icons/breakpoint.svg
import { createElement as h, useId } from "react";

export function Breakpoint({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-breakpoint-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-breakpoint-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-breakpoint-window", "d": "M9.36 5.25H19.74Q20.6 5.25 20.6 6.11V6.43Q20.6 7.29 19.74 7.29H9.36Q8.5 7.29 8.5 6.43V6.11Q8.5 5.25 9.36 5.25ZM9.36 16.71H19.74Q20.6 16.71 20.6 17.57V17.89Q20.6 18.75 19.74 18.75H9.36Q8.5 18.75 8.5 17.89V17.57Q8.5 16.71 9.36 16.71ZM9.36 10.98H16.94Q17.8 10.98 17.8 11.84V12.16Q17.8 13.02 16.94 13.02H9.36Q8.5 13.02 8.5 12.16V11.84Q8.5 10.98 9.36 10.98Z"}), h("g", {"id": id + "-knick-breakpoint-rear"}, h("path", {"d": "M9.36 5.25H19.74Q20.6 5.25 20.6 6.11V6.43Q20.6 7.29 19.74 7.29H9.36Q8.5 7.29 8.5 6.43V6.11Q8.5 5.25 9.36 5.25ZM9.36 16.71H19.74Q20.6 16.71 20.6 17.57V17.89Q20.6 18.75 19.74 18.75H9.36Q8.5 18.75 8.5 17.89V17.57Q8.5 16.71 9.36 16.71ZM9.36 10.98H16.94Q17.8 10.98 17.8 11.84V12.16Q17.8 13.02 16.94 13.02H9.36Q8.5 13.02 8.5 12.16V11.84Q8.5 10.98 9.36 10.98Z", "fill": "url(#" + id + "-knick-breakpoint-smoke)"}), h("path", {"d": "M2.26 12C2.26 13.36 3.36 14.46 4.72 14.46C6.08 14.46 7.18 13.36 7.18 12C7.18 10.64 6.08 9.54 4.72 9.54C3.36 9.54 2.26 10.64 2.26 12Z", "fill": "url(#" + id + "-knick-breakpoint-metal)"}))),
    h("use", {"href": "#" + id + "-knick-breakpoint-rear"})
  );
}
