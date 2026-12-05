// Generated from icons/folder-open.svg
import { createElement as h, useId } from "react";

export function FolderOpen({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-folder-open-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-folder-open-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-folder-open-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-folder-open-window", "d": "M2.7 19 5.9 10q.4-1.3 2.1-1.3h12.5q2 0 1.3 2L19 19q-.5 1.4-2 1.4H4q-1.6 0-1.3-1.4Z"}), h("g", {"id": id + "-knick-folder-open-rear"}, h("path", {"d": "M2.3 18V6q0-2 2.4-2h5l2.3 2.5h6q2 0 2 2V18Z", "fill": "url(#" + id + "-knick-folder-open-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-folder-open-rear"}),
    h("path", {"d": "M2.7 19 5.9 10q.4-1.3 2.1-1.3h12.5q2 0 1.3 2L19 19q-.5 1.4-2 1.4H4q-1.6 0-1.3-1.4Z", "fill": "url(#" + id + "-knick-folder-open-frost)", "stroke": "url(#" + id + "-knick-folder-open-edge)", "strokeWidth": ".65"}),
    h("path", {"d": "M7.3 10h12", "fill": "none", "stroke": "white", "strokeWidth": "0.7", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
