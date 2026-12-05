// Generated from icons/cloud-download.svg
import { createElement as h, useId } from "react";

export function CloudDownload({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-cloud-download-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-cloud-download-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("linearGradient", {"id": id + "-knick-cloud-download-edge", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "2", "x2": "15", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#ffffff", "stopOpacity": "0.94"}), h("stop", {"offset": "0.42", "stopColor": "#ffffff", "stopOpacity": "0.66"}), h("stop", {"offset": "0.78", "stopColor": "#ffffff", "stopOpacity": "0.12"}), h("stop", {"offset": "1", "stopColor": "#5e5e68", "stopOpacity": "0.18"})), h("path", {"id": id + "-knick-cloud-download-window", "d": "M2.8 14q2.1-3.2 6.4-1.4 2.4-4.3 6.6-2.5 2.6 1 5.1.2 3.4 8.3-3.7 8.6H7q-4.2 0-4.2-4.9Z"}), h("g", {"id": id + "-knick-cloud-download-rear"}, h("path", {"d": "M6.4 18.8a5 5 0 0 1-.8-9.9 6.5 6.5 0 0 1 12.5-.5 5.3 5.3 0 0 1-.1 10.5Z", "fill": "url(#" + id + "-knick-cloud-download-graphite)"}))),
    h("use", {"href": "#" + id + "-knick-cloud-download-rear"}),
    h("path", {"d": "M2.8 14q2.1-3.2 6.4-1.4 2.4-4.3 6.6-2.5 2.6 1 5.1.2 3.4 8.3-3.7 8.6H7q-4.2 0-4.2-4.9Z", "fill": "url(#" + id + "-knick-cloud-download-frost)", "stroke": "url(#" + id + "-knick-cloud-download-edge)", "strokeWidth": ".65"}),
    h("path", {"d": "M12 9.2v7.2m-3.2-3.1 3.2 3.2 3.2-3.2", "fill": "none", "stroke": "#ececee", "strokeWidth": "3.7", "strokeLinecap": "round", "strokeLinejoin": "round"}),
    h("path", {"d": "M12 9.2v7.2m-3.2-3.1 3.2 3.2 3.2-3.2", "fill": "none", "stroke": "url(#" + id + "-knick-cloud-download-graphite)", "strokeWidth": "2.1", "strokeLinecap": "round", "strokeLinejoin": "round"})
  );
}
