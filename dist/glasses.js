// Generated from icons/glasses.svg
import { createElement as h, useId } from "react";

export function Glasses({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-glasses-graphite", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "16", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#a4a4ac"}), h("stop", {"offset": "0.27", "stopColor": "#797982"}), h("stop", {"offset": "0.66", "stopColor": "#55555f"}), h("stop", {"offset": "1", "stopColor": "#383841"})), h("path", {"id": id + "-knick-glasses-window", "d": "M2.35 12q0-1.35 1.42-1.48l5.61-.25q1.61-.04 1.56 1.55l-.18 2.16q-.32 3.51-3.81 3.65-3.74.11-4.32-3.06Z M21.65 12q0-1.35-1.42-1.48l-5.61-.25q-1.61-.04-1.56 1.55l.18 2.16q.32 3.51 3.81 3.65 3.74.11 4.32-3.06Z", "fillRule": "nonzero", "clipRule": "nonzero"}), h("g", {"id": id + "-knick-glasses-rear"}, h("path", {"d": "M2.72 12.18 4.1 7.05q.24-1.01 1.42-1.14m15.76 6.27L19.9 7.05q-.24-1.01-1.42-1.14", "fill": "none", "stroke": "url(#" + id + "-knick-glasses-satin)", "strokeWidth": "1.32", "strokeLinecap": "round", "strokeLinejoin": "round"}), h("path", {"d": "M10.48 12.75q1.52-1.55 3.04 0", "fill": "none", "stroke": "url(#" + id + "-knick-glasses-graphite)", "strokeWidth": "1.32", "strokeLinecap": "round", "strokeLinejoin": "round"})), h("linearGradient", {"id": id + "-knick-glasses-satin", "gradientUnits": "userSpaceOnUse", "x1": "5", "y1": "3", "x2": "16", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#bcbcc5", "stopOpacity": "1"}), h("stop", {"offset": ".35", "stopColor": "#9999a4", "stopOpacity": "1"}), h("stop", {"offset": ".77", "stopColor": "#777783", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#686875", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-glasses-lens-tint", "x1": ".15", "y1": "0", "x2": ".84", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#d9d9e1", "stopOpacity": ".42"}), h("stop", {"offset": ".48", "stopColor": "#b7b8c5", "stopOpacity": ".22"}), h("stop", {"offset": "1", "stopColor": "#898b9a", "stopOpacity": ".34"}))),
    h("g", null, h("use", {"href": "#" + id + "-knick-glasses-rear"}), h("use", {"href": "#" + id + "-knick-glasses-window", "fill": "url(#" + id + "-knick-glasses-lens-tint)", "stroke": "url(#" + id + "-knick-glasses-satin)", "strokeWidth": "1.03", "strokeLinejoin": "round"}), h("path", {"d": "M3.68 12.66q.02-.76.8-.79l1.95-.1m7.8.81q.02-.74.78-.69l1.73.08", "fill": "none", "stroke": "#f2f2f6", "strokeWidth": ".40", "strokeLinecap": "round", "strokeLinejoin": "round"}))
  );
}
