// Generated from icons/git-commit.svg
import { createElement as h, useId } from "react";

export function GitCommit({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-git-commit-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-git-commit-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-git-commit-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-git-commit-window", "d": "M8.75 12a3.25 3.25 0 1 0 6.5 0a3.25 3.25 0 1 0 -6.5 0Z"}), h("g", {"id": id + "-knick-git-commit-rear"}, h("path", {"d": "M3 12h18", "fill": "none", "stroke": "url(#" + id + "-knick-git-commit-graphite)", "strokeWidth": "2.8", "strokeLinecap": "round", "strokeLinejoin": "round"}))),
    h("use", {"href": "#" + id + "-knick-git-commit-rear"}),
    h("circle", {"cx": "12", "cy": "12", "r": "5.7", "fill": "url(#" + id + "-knick-git-commit-graphite)"}),
    h("circle", {"cx": "12", "cy": "12", "r": "3.25", "fill": "url(#" + id + "-knick-git-commit-frost)", "stroke": "url(#" + id + "-knick-git-commit-edge)", "strokeWidth": ".65"})
  );
}
