// Generated from icons/git-pull-request.svg
import { createElement as h, useId } from "react";

export function GitPullRequest({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-git-pull-request-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-git-pull-request-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-git-pull-request-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-git-pull-request-window", "d": "M4.7 5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z M4.7 19a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z M16.7 19a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z"}), h("g", {"id": id + "-knick-git-pull-request-rear"}, h("path", {"d": "M6 5v14m12 0v-8q0-5-5-5h-1m3-3-3 3 3 3", "fill": "none", "stroke": "url(#" + id + "-knick-git-pull-request-graphite)", "strokeWidth": "2.4", "strokeLinecap": "round", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-git-pull-request-rear"}),
    h("circle", {"cx": "6", "cy": "5", "r": "3.1", "fill": "url(#" + id + "-knick-git-pull-request-graphite)"}),
    h("circle", {"cx": "6", "cy": "5", "r": "1.3", "fill": "url(#" + id + "-knick-git-pull-request-frost)", "stroke": "url(#" + id + "-knick-git-pull-request-edge)", "strokeWidth": ".65"}),
    h("circle", {"cx": "6", "cy": "19", "r": "3.1", "fill": "url(#" + id + "-knick-git-pull-request-graphite)"}),
    h("circle", {"cx": "6", "cy": "19", "r": "1.3", "fill": "url(#" + id + "-knick-git-pull-request-frost)", "stroke": "url(#" + id + "-knick-git-pull-request-edge)", "strokeWidth": ".65"}),
    h("circle", {"cx": "18", "cy": "19", "r": "3.1", "fill": "url(#" + id + "-knick-git-pull-request-graphite)"}),
    h("circle", {"cx": "18", "cy": "19", "r": "1.3", "fill": "url(#" + id + "-knick-git-pull-request-frost)", "stroke": "url(#" + id + "-knick-git-pull-request-edge)", "strokeWidth": ".65"})
  );
}
