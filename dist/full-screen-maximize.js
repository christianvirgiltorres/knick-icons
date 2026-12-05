// Generated from icons/full-screen-maximize.svg
import { createElement as h, useId } from "react";

export function FullScreenMaximize({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-full-screen-maximize-window", "d": "M15 2.4H20.2Q20.78 2.4 21.19 2.81Q21.6 3.22 21.6 3.8V9Q21.6 9.58 21.19 9.99Q20.78 10.4 20.2 10.4Q19.62 10.4 19.21 9.99Q18.8 9.58 18.8 9V5.2H15Q14.42 5.2 14.01 4.79Q13.6 4.38 13.6 3.8Q13.6 3.22 14.01 2.81Q14.42 2.4 15 2.4ZM2.4 9V3.8Q2.4 3.22 2.81 2.81Q3.22 2.4 3.8 2.4H9Q9.58 2.4 9.99 2.81Q10.4 3.22 10.4 3.8Q10.4 4.38 9.99 4.79Q9.58 5.2 9 5.2H5.2V9Q5.2 9.58 4.79 9.99Q4.38 10.4 3.8 10.4Q3.22 10.4 2.81 9.99Q2.4 9.58 2.4 9ZM21.6 15V20.2Q21.6 20.78 21.19 21.19Q20.78 21.6 20.2 21.6H15Q14.42 21.6 14.01 21.19Q13.6 20.78 13.6 20.2Q13.6 19.62 14.01 19.21Q14.42 18.8 15 18.8H18.8V15Q18.8 14.42 19.21 14.01Q19.62 13.6 20.2 13.6Q20.78 13.6 21.19 14.01Q21.6 14.42 21.6 15ZM9 21.6H3.8Q3.22 21.6 2.81 21.19Q2.4 20.78 2.4 20.2V15Q2.4 14.42 2.81 14.01Q3.22 13.6 3.8 13.6Q4.38 13.6 4.79 14.01Q5.2 14.42 5.2 15V18.8H9Q9.58 18.8 9.99 19.21Q10.4 19.62 10.4 20.2Q10.4 20.78 9.99 21.19Q9.58 21.6 9 21.6Z"}), h("linearGradient", {"id": id + "-knick-full-screen-maximize-face", "gradientUnits": "userSpaceOnUse", "x1": "7", "y1": "4", "x2": "15", "y2": "21"}, h("stop", {"stopColor": "#b4b4bb"}), h("stop", {"offset": ".34", "stopColor": "#909097"}), h("stop", {"offset": ".66", "stopColor": "#74747c"}), h("stop", {"offset": "1", "stopColor": "#626269"})), h("linearGradient", {"id": id + "-knick-full-screen-maximize-rim", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "5", "x2": "16", "y2": "20"}, h("stop", {"stopColor": "#f6f6f8", "stopOpacity": ".90"}), h("stop", {"offset": ".52", "stopColor": "#e6e6ea", "stopOpacity": ".46"}), h("stop", {"offset": "1", "stopColor": "#94949c", "stopOpacity": ".18"}))),
    h("use", {"id": id + "-knick-full-screen-maximize-rear", "href": "#" + id + "-knick-full-screen-maximize-window", "transform": "translate(0 .65)", "fill": "#494950"}),
    h("use", {"href": "#" + id + "-knick-full-screen-maximize-window", "fill": "url(#" + id + "-knick-full-screen-maximize-face)", "stroke": "url(#" + id + "-knick-full-screen-maximize-rim)", "strokeWidth": ".34"})
  );
}
