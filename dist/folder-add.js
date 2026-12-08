// Generated from icons/folder-add.svg
import { createElement as h, useId } from "react";

export function FolderAdd({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("path", {"id": id + "-knick-folder-add-rear", "d": "M2.12 7.11q0-2.82 2.69-2.82h4.4l2.17 2.21h6.79q2.48 0 2.48 2.55v3.14l-1.72 6.36H4.7q-1.39 0-1.57-1.54l-1.01-7.39Z"}), h("path", {"id": id + "-knick-folder-add-window", "d": "M4.58 9.4h15.85q1.54 0 1.27 1.55l-1.42 7.52q-.47 2.15-2.54 2.15H5.43q-2.12 0-2.47-2.15l-.8-6.55q-.32-2.52 2.42-2.52Z"}), h("linearGradient", {"id": id + "-knick-folder-add-inner", "x1": "0", "y1": "0", "x2": ".12", "y2": ".7"}, h("stop", {"stopColor": "#96969d"}), h("stop", {"offset": ".28", "stopColor": "#686870"}), h("stop", {"offset": ".65", "stopColor": "#36363e"}), h("stop", {"offset": "1", "stopColor": "#292930"})), h("linearGradient", {"id": id + "-knick-folder-add-paper", "x1": "0", "y1": "0", "x2": ".02", "y2": ".7"}, h("stop", {"stopColor": "#ceced3"}), h("stop", {"offset": ".53", "stopColor": "#aaaab2"}), h("stop", {"offset": "1", "stopColor": "#75757f"})), h("linearGradient", {"id": id + "-knick-folder-add-face", "x1": ".18", "y1": "0", "x2": ".72", "y2": "1"}, h("stop", {"stopColor": "#e1e1e5"}), h("stop", {"offset": ".23", "stopColor": "#cccdd2"}), h("stop", {"offset": ".65", "stopColor": "#adaeb6"}), h("stop", {"offset": ".91", "stopColor": "#9c9da6"}), h("stop", {"offset": "1", "stopColor": "#91929c"})), h("linearGradient", {"id": id + "-knick-folder-add-face-rim", "x1": ".22", "y1": "0", "x2": ".46", "y2": "1"}, h("stop", {"stopColor": "#fbfbfd"}), h("stop", {"offset": ".36", "stopColor": "#dadbe0"}), h("stop", {"offset": ".82", "stopColor": "#9b9ba5"}), h("stop", {"offset": "1", "stopColor": "#82838e"})), h("filter", {"id": id + "-knick-folder-add-soft", "filterUnits": "userSpaceOnUse", "x": "0", "y": "2", "width": "24", "height": "21", "colorInterpolationFilters": "sRGB"}, h("feGaussianBlur", {"stdDeviation": ".48"})), h("clipPath", {"id": id + "-knick-folder-add-pocket"}, h("use", {"href": "#" + id + "-knick-folder-add-rear"}))),
    h("use", {"href": "#" + id + "-knick-folder-add-window", "fill": "#191921", "opacity": ".25", "transform": "translate(.24 .82)", "filter": "url(#" + id + "-knick-folder-add-soft)"}),
    h("use", {"href": "#" + id + "-knick-folder-add-rear", "fill": "url(#" + id + "-knick-folder-add-inner)", "stroke": "#787881", "strokeWidth": ".20", "strokeLinejoin": "round"}),
    h("path", {"d": "M2.4 6.83q.09-2.27 2.49-2.28h4.17l2.07 2.08", "fill": "none", "stroke": "#e4e4e9", "strokeOpacity": ".6", "strokeWidth": ".26", "strokeLinecap": "round"}),
    h("g", {"clipPath": "url(#" + id + "-knick-folder-add-pocket)"}, h("path", {"d": "M3.14 9.8 3.4 8.65q.17-.78 1.08-.82l13.68-.53q1.02-.04 1.15.96l.28 2.48Z", "fill": "url(#" + id + "-knick-folder-add-paper)", "stroke": "#ececf0", "strokeWidth": ".19"}), h("use", {"href": "#" + id + "-knick-folder-add-window", "fill": "#222229", "opacity": ".76", "transform": "translate(.13 -.24)", "filter": "url(#" + id + "-knick-folder-add-soft)"})),
    h("use", {"href": "#" + id + "-knick-folder-add-window", "transform": "translate(.04 .36)", "fill": "#70717c"}),
    h("use", {"href": "#" + id + "-knick-folder-add-window", "fill": "url(#" + id + "-knick-folder-add-face)", "stroke": "url(#" + id + "-knick-folder-add-face-rim)", "strokeWidth": ".23"}),
    h("path", {"d": "M8.6 14.6h7m-3.5-3.5v7", "fill": "none", "stroke": "#52525e", "strokeWidth": "2", "strokeLinecap": "round"})
  );
}
