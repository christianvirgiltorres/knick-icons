// Generated from icons/usb.svg
import { createElement as h, useId } from "react";

export function Usb({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-usb-graphite", "x1": ".18", "y1": "0", "x2": ".73", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#9899a4"}), h("stop", {"offset": ".36", "stopColor": "#747480"}), h("stop", {"offset": "1", "stopColor": "#4e4f5a"})), h("linearGradient", {"id": id + "-knick-usb-edge", "x1": ".18", "y1": "0", "x2": ".73", "y2": "1"}, h("stop", {"offset": "0", "stopColor": "#f3f3f7"}), h("stop", {"offset": ".38", "stopColor": "#d3d3db"}), h("stop", {"offset": "1", "stopColor": "#767782"})), h("linearGradient", {"id": id + "-knick-usb-shell", "x1": "0", "y1": ".1", "x2": "1", "y2": ".55"}, h("stop", {"offset": "0", "stopColor": "#a5a6af"}), h("stop", {"offset": ".28", "stopColor": "#dddde4"}), h("stop", {"offset": ".55", "stopColor": "#c8c8d0"}), h("stop", {"offset": "1", "stopColor": "#a3a4af"})), h("path", {"id": id + "-knick-usb-window", "d": "M6.79 9.49q0-1.1 1.11-1.1h8.2q1.11 0 1.11 1.1v5.87q0 1.58-1.24 2.55l-1.94 1.42h-4.06l-1.94-1.42q-1.24-.97-1.24-2.55Z"}), h("g", {"id": id + "-knick-usb-rear"}, h("path", {"d": "M8.52 2.32h6.96q.62 0 .62.64v6.28H7.9V2.96q0-.64.62-.64Z", "fill": "url(#" + id + "-knick-usb-shell)", "stroke": "#80818c", "strokeWidth": ".30"}), h("path", {"d": "M9.23 4.67h1.77v1.56H9.23Zm3.77 0h1.77v1.56H13Z", "fill": "#4b4c56"}), h("path", {"d": "M10.41 17.92h3.18v3.64q0 .61-.59.61h-2q-.59 0-.59-.61Z", "fill": "url(#" + id + "-knick-usb-graphite)"})), h("filter", {"id": id + "-knick-usb-cast", "filterUnits": "userSpaceOnUse", "x": "-1", "y": "-1", "width": "26", "height": "26", "colorInterpolationFilters": "sRGB"}, h("feOffset", {"in": "SourceAlpha", "dx": "0.1", "dy": "0.35"}), h("feGaussianBlur", {"stdDeviation": "0.25"}), h("feComponentTransfer", null, h("feFuncA", {"type": "linear", "slope": "0.29"})), h("feMerge", null, h("feMergeNode", null), h("feMergeNode", {"in": "SourceGraphic"})))),
    h("g", {"filter": "url(#" + id + "-knick-usb-cast)"}, h("use", {"href": "#" + id + "-knick-usb-rear"}), h("use", {"href": "#" + id + "-knick-usb-window", "fill": "url(#" + id + "-knick-usb-graphite)", "stroke": "url(#" + id + "-knick-usb-edge)", "strokeWidth": ".35"}), h("path", {"d": "M8.74 10.04h6.48", "fill": "none", "stroke": "#d4d4db", "strokeWidth": ".39", "strokeLinecap": "round"}), h("path", {"d": "M10.31 14.15h3.38m-3.38 1.49h3.38", "fill": "none", "stroke": "#b3b4bf", "strokeWidth": ".52", "strokeLinecap": "round"}))
  );
}
