// Generated from icons/file-pdf.svg
import { createElement as h, useId } from "react";

export function FilePdf({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-file-pdf-metal", "x1": ".22", "y1": "0", "x2": ".70", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#d4d4da"}), h("stop", {"offset": "0.27", "stopColor": "#aaaab4"}), h("stop", {"offset": "0.66", "stopColor": "#82828e"}), h("stop", {"offset": "1", "stopColor": "#555561"})), h("path", {"id": id + "-knick-file-pdf-window", "d": "M6.8 2.45h7.25q.8 0 1.36.57l3.47 3.55q.62.64.62 1.5v11.15q0 2.33-2.34 2.33H6.8q-2.3 0-2.3-2.33V4.78q0-2.33 2.3-2.33Z"}), h("g", {"id": id + "-knick-file-pdf-rear"}, h("use", {"href": "#" + id + "-knick-file-pdf-window", "fill": "url(#" + id + "-knick-file-pdf-paper)", "stroke": "#a7a7b0", "strokeWidth": ".28"}), h("path", {"d": "M14.24 2.49q.65.09 1.15.6l3.58 3.68q.46.49.51 1.04l-3.66-.22q-1.52-.1-1.55-1.63Z", "fill": "url(#" + id + "-knick-file-pdf-metal)"}), h("rect", {"x": "2.32", "y": "9.34", "width": "19.35", "height": "8.76", "rx": "1.44", "fill": "#565660", "stroke": "#484853", "strokeWidth": ".19"}), h("path", {"d": "M5.03 16.19v-4.98h1.71q1.68 0 1.68 1.57 0 1.52-1.68 1.52H5.1M10.45 16.19v-4.98h1.25q2.31 0 2.31 2.47 0 2.51-2.31 2.51ZM16.13 16.19v-4.98h3.04m-3.01 2.24h2.42", "fill": "none", "stroke": "#fafafd", "strokeWidth": "1.03", "strokeLinejoin": "round", "strokeLinecap": "round"})), h("filter", {"id": id + "-knick-file-pdf-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.1", "dy": "0.35"}), h("feGaussianBlur", {"stdDeviation": "0.24"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"}))), h("linearGradient", {"id": id + "-knick-file-pdf-paper", "x1": ".2", "y1": "0", "x2": ".76", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#eeeef1"}), h("stop", {"offset": ".55", "stopColor": "#d5d5dc"}), h("stop", {"offset": "1", "stopColor": "#abacb7"}))),
    h("g", {"filter": "url(#" + id + "-knick-file-pdf-cast)"}, h("use", {"href": "#" + id + "-knick-file-pdf-rear"}))
  );
}
