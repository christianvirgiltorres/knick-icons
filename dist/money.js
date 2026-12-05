// Generated from icons/money.svg
import { createElement as h, useId } from "react";

export function Money({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-money-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-money-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-money-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-money-window", "d": "M3.2 8.55h17.6q1.05 0 1.05 1.05v7.55q0 1.05 -1.05 1.05h-17.6q-1.05 0 -1.05 -1.05v-7.55q0 -1.05 1.05 -1.05Z"}), h("g", {"id": id + "-knick-money-rear"}, h("path", {"d": "m3.1 7.5 15.85-3.1q1.4-.28 1.65 1.15l1.25 7.2-18.45 3.1Z", "fill": "url(#" + id + "-knick-money-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-money-rear"}),
    h("rect", {"x": "1.55", "y": "8.05", "width": "20.9", "height": "11.05", "rx": "1.45", "fill": "url(#" + id + "-knick-money-graphite)", "stroke": "#77777d", "strokeWidth": ".42"}),
    h("rect", {"x": "2.15", "y": "8.55", "width": "19.7", "height": "9.65", "rx": "1.05", "fill": "url(#" + id + "-knick-money-frost)", "stroke": "url(#" + id + "-knick-money-edge)", "strokeWidth": ".6"}),
    h("path", {"d": "M5 8.55h2.25v9.65H5Z", "fill": "url(#" + id + "-knick-money-graphite)"}),
    h("path", {"d": "M15.2 10.45h-2.4c-2 0-2.05 2.55-.18 2.85l.88.16c1.94.34 1.74 2.83-.26 2.83h-2.58m2.35-6.65v1.03m0 5.55v.93", "fill": "none", "stroke": "url(#" + id + "-knick-money-graphite)", "strokeWidth": "1.4", "strokeLinecap": "round"}),
    h("path", {"d": "M18.3 15.7h1.8", "stroke": "#88888f", "strokeWidth": ".95", "strokeLinecap": "round"})
  );
}
