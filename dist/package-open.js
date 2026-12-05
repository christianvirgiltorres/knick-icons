// Generated from icons/package-open.svg
import { createElement as h, useId } from "react";

export function PackageOpen({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-package-open-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-package-open-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-package-open-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-package-open-window", "d": "M3.1 9.25 12 12.45 20.9 9.25V17.55Q20.9 18.45 20.15 18.8L12 22L3.85 18.8Q3.1 18.45 3.1 17.55V9.25Z"}), h("g", {"id": id + "-knick-package-open-rear"}, h("path", {"d": "M3.1 9.25 12 12.45 20.9 9.25V17.55Q20.9 18.45 20.15 18.8L12 22L3.85 18.8Q3.1 18.45 3.1 17.55V9.25Z", "fill": "url(#" + id + "-knick-package-open-metal)"}), h("path", {"d": "M12 12.45 20.9 9.25V17.55Q20.9 18.45 20.15 18.8L12 22V12.45Z", "fill": "url(#" + id + "-knick-package-open-smoke)"}), h("path", {"d": "M3.1 9.2L12 4.95L20.9 9.2L12 8.6Z", "fill": "url(#" + id + "-knick-package-open-frost)"}), h("path", {"d": "M3.1 9.2L7.6 10.87L12 12.5L8 15.95L1 13.4L0.85 12.84ZM12 12.5L16.4 10.87L20.9 9.2L23.15 12.84L23 13.4L16 15.95Z", "fill": "url(#" + id + "-knick-package-open-frost)"}), h("path", {"d": "M15.25 16.94L18.52 15.75Q18.93 15.6 18.93 16.03V17.08Q18.93 17.42 18.62 17.54L15.4 18.72Q15 18.87 15 18.46V17.38Q15 17.03 15.25 16.94Z", "fill": "url(#" + id + "-knick-package-open-frost)"}))),
    h("use", {"href": "#" + id + "-knick-package-open-rear"})
  );
}
