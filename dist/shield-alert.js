// Generated from icons/shield-alert.svg
import { createElement as h, useId } from "react";

export function ShieldAlert({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-shield-alert-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-shield-alert-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-shield-alert-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-shield-alert-window", "d": "M12 4.8q3.8 2.4 6.8 2.7v4.8q0 4.1-6.8 7.4-6.8-3.3-6.8-7.4V7.5q3-.3 6.8-2.7Z"}), h("g", {"id": id + "-knick-shield-alert-rear"}, h("path", {"d": "M12 2.5q4.4 3.1 8.7 3.6v6.1c0 4.4-3.4 7.4-8.7 9.8-5.3-2.4-8.7-5.4-8.7-9.8V6.1q4.3-.5 8.7-3.6Z", "fill": "url(#" + id + "-knick-shield-alert-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-shield-alert-rear"}),
    h("path", {"d": "M12 4.8q3.8 2.4 6.8 2.7v4.8q0 4.1-6.8 7.4-6.8-3.3-6.8-7.4V7.5q3-.3 6.8-2.7Z", "fill": "url(#" + id + "-knick-shield-alert-frost)", "stroke": "url(#" + id + "-knick-shield-alert-edge)", "strokeWidth": ".65"}),
    h("path", {"d": "M12 8v5.1", "fill": "none", "stroke": "url(#" + id + "-knick-shield-alert-graphite)", "strokeWidth": "2.1", "strokeLinecap": "round", "strokeLinejoin": "round"}),
    h("circle", {"cx": "12", "cy": "16", "r": "1.2", "fill": "url(#" + id + "-knick-shield-alert-graphite)"})
  );
}
