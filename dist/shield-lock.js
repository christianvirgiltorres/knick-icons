// Generated from icons/shield-lock.svg
import { createElement as h, useId } from "react";

export function ShieldLock({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-shield-lock-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-shield-lock-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-shield-lock-window", "d": "M12 2.6C14.8 4.1 17.6 5.2 20.3 5.7V11C20.3 15.9 17.3 19.4 12 21.4C6.7 19.4 3.7 15.9 3.7 11V5.7C6.4 5.2 9.2 4.1 12 2.6ZM12 4.55C9.8 5.68 7.6 6.65 5.45 7.12V11C5.45 14.9 7.85 17.9 12 19.55C16.15 17.9 18.55 14.9 18.55 11V7.12C16.4 6.65 14.2 5.68 12 4.55Z"}), h("g", {"id": id + "-knick-shield-lock-rear"}, h("path", {"d": "M12 2.6C14.8 4.1 17.6 5.2 20.3 5.7V11C20.3 15.9 17.3 19.4 12 21.4C6.7 19.4 3.7 15.9 3.7 11V5.7C6.4 5.2 9.2 4.1 12 2.6ZM12 4.55C9.8 5.68 7.6 6.65 5.45 7.12V11C5.45 14.9 7.85 17.9 12 19.55C16.15 17.9 18.55 14.9 18.55 11V7.12C16.4 6.65 14.2 5.68 12 4.55Z", "fill": "url(#" + id + "-knick-shield-lock-smoke)"}), h("path", {"d": "M9.6 11.45V10.15Q9.6 7.75 12 7.75Q14.4 7.75 14.4 10.15V11.45Q14.4 11.48 14.4 11.51Q14.9 11.68 14.9 12.35V15.15Q14.9 16.05 14 16.05H10Q9.1 16.05 9.1 15.15V12.35Q9.1 11.68 9.6 11.51Q9.6 11.48 9.6 11.45ZM13.2 11.45V10.15Q13.2 8.95 12 8.95Q10.8 8.95 10.8 10.15V11.45H13.2Z", "fill": "url(#" + id + "-knick-shield-lock-metal)"}))),
    h("use", {"href": "#" + id + "-knick-shield-lock-rear"})
  );
}
