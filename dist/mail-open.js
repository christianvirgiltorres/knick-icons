// Generated from icons/mail-open.svg
import { createElement as h, useId } from "react";

export function MailOpen({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-mail-open-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-mail-open-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("linearGradient", {"id": id + "-knick-mail-open-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-mail-open-window", "d": "M2.5 9.65 11.05 3.08Q12 2.32 12.95 3.08L21.5 9.65L12 15.05L2.5 9.65Z"}), h("g", {"id": id + "-knick-mail-open-rear"}, h("path", {"d": "M2.5 9.65 11.05 3.08Q12 2.32 12.95 3.08L21.5 9.65L12 15.05L2.5 9.65Z", "fill": "url(#" + id + "-knick-mail-open-smoke)"}), h("path", {"d": "M7.83 7.2H16.17Q17.25 7.2 17.25 8.28V14.22Q17.25 15.3 16.17 15.3H7.83Q6.75 15.3 6.75 14.22V8.28Q6.75 7.2 7.83 7.2ZM8.45 9.83Q8.1 9.83 8.1 10.18V10.68Q8.1 11.03 8.45 11.03H15.55Q15.9 11.03 15.9 10.68V10.18Q15.9 9.83 15.55 9.83Z", "fill": "url(#" + id + "-knick-mail-open-frost)"}), h("path", {"d": "M2.5 10.55 11.06 15.1Q12 15.6 12.94 15.1L21.5 10.55V18.42Q21.5 20.15 19.7 20.15H4.3Q2.5 20.15 2.5 18.42V10.55Z", "fill": "url(#" + id + "-knick-mail-open-metal)"}))),
    h("use", {"href": "#" + id + "-knick-mail-open-rear"})
  );
}
