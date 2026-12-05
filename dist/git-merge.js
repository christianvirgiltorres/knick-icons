// Generated from icons/git-merge.svg
import { createElement as h, useId } from "react";

export function GitMerge({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-git-merge-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-git-merge-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-git-merge-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-git-merge-window", "d": "M4.6 5.2a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z M16.6 5.2a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0Z"}), h("g", {"id": id + "-knick-git-merge-rear"}, h("path", {"d": "M6 5.3v2.1c0 4.4 6 4.4 6 8.4m6-10.5v2.1c0 4.4-6 4.4-6 8.4v4", "fill": "none", "stroke": "url(#" + id + "-knick-git-merge-graphite)", "strokeWidth": "2.4", "strokeLinecap": "round"}))),
    h("use", {"href": "#" + id + "-knick-git-merge-rear"}),
    h("path", {"d": "m9.1 17.6 2.9 3 2.9-3", "fill": "none", "stroke": "url(#" + id + "-knick-git-merge-graphite)", "strokeWidth": "2.4", "strokeLinecap": "round", "strokeLinejoin": "round"}),
    h("circle", {"cx": "6", "cy": "5.2", "r": "3.15", "fill": "url(#" + id + "-knick-git-merge-graphite)"}),
    h("circle", {"cx": "6", "cy": "5.2", "r": "1.4", "fill": "url(#" + id + "-knick-git-merge-frost)", "stroke": "url(#" + id + "-knick-git-merge-edge)", "strokeWidth": ".6"}),
    h("circle", {"cx": "18", "cy": "5.2", "r": "3.15", "fill": "url(#" + id + "-knick-git-merge-graphite)"}),
    h("circle", {"cx": "18", "cy": "5.2", "r": "1.4", "fill": "url(#" + id + "-knick-git-merge-frost)", "stroke": "url(#" + id + "-knick-git-merge-edge)", "strokeWidth": ".6"})
  );
}
