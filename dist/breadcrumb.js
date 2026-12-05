// Generated from icons/breadcrumb.svg
import { createElement as h, useId } from "react";

export function Breadcrumb({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-breadcrumb-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-breadcrumb-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("path", {"id": id + "-knick-breadcrumb-window", "d": "M11 10H13.3Q14.3 10 14.3 11V13Q14.3 14 13.3 14H11Q10 14 10 13V11Q10 10 11 10ZM3.8 10H6.1Q7.1 10 7.1 11V13Q7.1 14 6.1 14H3.8Q2.8 14 2.8 13V11Q2.8 10 3.8 10ZM18.2 10H20.5Q21.5 10 21.5 11V13Q21.5 14 20.5 14H18.2Q17.2 14 17.2 13V11Q17.2 10 18.2 10Z"}), h("g", {"id": id + "-knick-breadcrumb-rear"}, h("path", {"d": "M11 10H13.3Q14.3 10 14.3 11V13Q14.3 14 13.3 14H11Q10 14 10 13V11Q10 10 11 10ZM3.8 10H6.1Q7.1 10 7.1 11V13Q7.1 14 6.1 14H3.8Q2.8 14 2.8 13V11Q2.8 10 3.8 10ZM18.2 10H20.5Q21.5 10 21.5 11V13Q21.5 14 20.5 14H18.2Q17.2 14 17.2 13V11Q17.2 10 18.2 10Z", "fill": "url(#" + id + "-knick-breadcrumb-metal)"}), h("path", {"d": "M15.7 10.48 16.78 11.68Q17.07 12 16.78 12.32L15.7 13.52Q15.39 13.87 15.03 13.55Q14.68 13.24 15 12.88L15.79 12L15 11.12Q14.68 10.76 15.03 10.45Q15.39 10.13 15.7 10.48ZM8.5 10.48 9.58 11.68Q9.87 12 9.58 12.32L8.5 13.52Q8.34 13.69 8.18 13.7Q8.01 13.71 7.83 13.55Q7.48 13.24 7.8 12.88L8.59 12L7.8 11.12Q7.48 10.76 7.83 10.45Q8.01 10.29 8.18 10.3Q8.34 10.31 8.5 10.48Z", "fill": "url(#" + id + "-knick-breadcrumb-smoke)"}))),
    h("use", {"href": "#" + id + "-knick-breadcrumb-rear"})
  );
}
