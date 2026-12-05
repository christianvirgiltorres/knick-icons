// Generated from icons/webhook.svg
import { createElement as h, useId } from "react";

export function Webhook({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-webhook-graphite", "gradientUnits": "userSpaceOnUse", "x1": "9", "y1": "2", "x2": "13", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#85858a", "stopOpacity": "1"}), h("stop", {"offset": "0.38", "stopColor": "#626268", "stopOpacity": "1"}), h("stop", {"offset": "1", "stopColor": "#39393e", "stopOpacity": "1"})), h("linearGradient", {"id": id + "-knick-webhook-frost", "gradientUnits": "userSpaceOnUse", "x1": "8", "y1": "3", "x2": "13", "y2": "22"}, h("stop", {"offset": "0", "stopColor": "#eaeaec", "stopOpacity": "0.78"}), h("stop", {"offset": "0.32", "stopColor": "#e1e1e4", "stopOpacity": "0.74"}), h("stop", {"offset": "0.72", "stopColor": "#c9c9cd", "stopOpacity": "0.72"}), h("stop", {"offset": "1", "stopColor": "#a9a9af", "stopOpacity": "0.77"})), h("path", {"id": id + "-knick-webhook-window", "d": "M9.1 4.8q.7-2.8 3.2-2.7M19.2 20.2q2.5-.9 2.1-3.1M2.3 16.2q-.1-2 1.8-3"}), h("g", {"id": id + "-knick-webhook-rear"}, h("g", {"fill": "none", "strokeWidth": "2.35", "strokeLinecap": "round"}, h("path", {"d": "m5.8 16.8 5.2-9A3.35 3.35 0 1 1 15 4.2", "stroke": "url(#" + id + "-knick-webhook-graphite)"}), h("path", {"d": "m12.7 5.5 5.2 9a3.35 3.35 0 1 1-2.7 5.1", "stroke": "url(#" + id + "-knick-webhook-graphite)"}), h("path", {"d": "M17.8 17.4H7.5a3.35 3.35 0 1 1-3.1-4.6", "stroke": "url(#" + id + "-knick-webhook-graphite)"}), h("path", {"d": "M9.1 4.8q.7-2.8 3.2-2.7M19.2 20.2q2.5-.9 2.1-3.1M2.3 16.2q-.1-2 1.8-3", "stroke": "url(#" + id + "-knick-webhook-frost)", "strokeWidth": "1"})))),
    h("use", {"href": "#" + id + "-knick-webhook-rear"})
  );
}
