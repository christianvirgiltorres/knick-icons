// Generated from icons/wifi.svg
import { createElement as h, useId } from "react";

export function Wifi({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-wifi-window", "d": "M1.63 7.44Q12 -1.95 22.37 7.44Q22.77 7.8 22.8 8.34Q22.83 8.87 22.46 9.27Q22.1 9.67 21.56 9.7Q21.03 9.73 20.63 9.36Q12 1.55 3.37 9.36Q2.97 9.73 2.44 9.7Q1.9 9.67 1.54 9.27Q1.17 8.87 1.2 8.34Q1.23 7.8 1.63 7.44ZM4.91 11.25Q12 4.62 19.09 11.25Q19.48 11.62 19.5 12.16Q19.52 12.69 19.15 13.09Q18.78 13.48 18.24 13.5Q17.71 13.52 17.31 13.15Q12 8.18 6.69 13.15Q6.29 13.52 5.76 13.5Q5.22 13.48 4.85 13.09Q4.48 12.69 4.5 12.16Q4.52 11.62 4.91 11.25ZM8.1 15.07Q12 11.29 15.9 15.07Q16.29 15.44 16.3 15.98Q16.31 16.52 15.93 16.9Q15.56 17.29 15.02 17.3Q14.48 17.31 14.1 16.93Q12 14.91 9.9 16.93Q9.52 17.31 8.98 17.3Q8.44 17.29 8.07 16.9Q7.69 16.52 7.7 15.98Q7.71 15.44 8.1 15.07ZM10.3 19C10.3 18.06 11.06 17.3 12 17.3C12.94 17.3 13.7 18.06 13.7 19C13.7 19.94 12.94 20.7 12 20.7C11.06 20.7 10.3 19.94 10.3 19Z"}), h("linearGradient", {"id": id + "-knick-wifi-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-wifi-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-wifi-rear", "href": "#" + id + "-knick-wifi-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-wifi-window", "fill": "url(#" + id + "-knick-wifi-face)", "stroke": "url(#" + id + "-knick-wifi-rim)", "strokeWidth": ".34"})
  );
}
