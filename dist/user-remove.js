// Generated from icons/user-remove.svg
import { createElement as h, useId } from "react";

export function UserRemove({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-user-remove-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-user-remove-steel", "gradientUnits": "userSpaceOnUse", "x1": "10", "y1": "3", "x2": "13", "y2": "20"}, h("stop", {"offset": "0", "stopColor": "#bbbbbf", "stopOpacity": "1"}), h("stop", {"offset": "0.35", "stopColor": "#88888d", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#56565c", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-user-remove-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-user-remove-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-user-remove-window", "d": "M2.5 17q4.5-3.4 11.6-.3l.6 2.2q-6.4 2.4-12.4.1Z"}), h("g", {"id": id + "-knick-user-remove-rear"}, h("circle", {"cx": "8.4", "cy": "7", "r": "4.25", "fill": "url(#" + id + "-knick-user-remove-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-user-remove-rear"}),
    h("path", {"d": "M1.6 19.4c0-4.7 2.8-7.2 6.8-7.2s6.8 2.5 6.8 7.2q-6.8 2.6-13.6 0Z", "fill": "url(#" + id + "-knick-user-remove-steel)"}),
    h("path", {"d": "M2.5 17q4.5-3.4 11.6-.3l.6 2.2q-6.4 2.4-12.4.1Z", "fill": "url(#" + id + "-knick-user-remove-frost)", "stroke": "url(#" + id + "-knick-user-remove-edge)", "strokeWidth": ".65"}),
    h("path", {"d": "M15.2 10h6.5", "fill": "none", "stroke": "url(#" + id + "-knick-user-remove-graphite)", "strokeWidth": "2.2", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
