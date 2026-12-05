// Generated from icons/queue.svg
import { createElement as h, useId } from "react";

export function Queue({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-queue-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-queue-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("path", {"id": id + "-knick-queue-window", "d": "M3.85 4.45H15.85Q16.7 4.45 16.7 5.3V5.8Q16.7 6.65 15.85 6.65H3.85Q3 6.65 3 5.8V5.3Q3 4.45 3.85 4.45ZM3.85 17.35H15.85Q16.7 17.35 16.7 18.2V18.7Q16.7 19.55 15.85 19.55H3.85Q3 19.55 3 18.7V18.2Q3 17.35 3.85 17.35ZM3.85 10.9H13.4Q14.25 10.9 14.25 11.75V12.25Q14.25 13.1 13.4 13.1H3.85Q3 13.1 3 12.25V11.75Q3 10.9 3.85 10.9Z"}), h("g", {"id": id + "-knick-queue-rear"}, h("path", {"d": "M3.85 4.45H15.85Q16.7 4.45 16.7 5.3V5.8Q16.7 6.65 15.85 6.65H3.85Q3 6.65 3 5.8V5.3Q3 4.45 3.85 4.45ZM3.85 17.35H15.85Q16.7 17.35 16.7 18.2V18.7Q16.7 19.55 15.85 19.55H3.85Q3 19.55 3 18.7V18.2Q3 17.35 3.85 17.35ZM3.85 10.9H13.4Q14.25 10.9 14.25 11.75V12.25Q14.25 13.1 13.4 13.1H3.85Q3 13.1 3 12.25V11.75Q3 10.9 3.85 10.9Z", "fill": "url(#" + id + "-knick-queue-metal)"}), h("path", {"d": "M16.25 11.18H19.26L18.47 10.38Q18.22 10.14 18.22 9.8Q18.22 9.46 18.47 9.22Q18.71 8.98 19.05 8.97Q19.39 8.97 19.63 9.22L21.83 11.42Q22.08 11.66 22.07 12Q22.07 12.34 21.83 12.58L19.63 14.78Q19.39 15.02 19.05 15.02Q18.71 15.02 18.47 14.78Q18.22 14.54 18.22 14.2Q18.22 13.86 18.47 13.62L19.26 12.82H16.25Q15.91 12.82 15.67 12.58Q15.42 12.34 15.42 12Q15.42 11.66 15.67 11.42Q15.91 11.18 16.25 11.18Z", "fill": "url(#" + id + "-knick-queue-smoke)"}))),
    h("use", {"href": "#" + id + "-knick-queue-rear"})
  );
}
