// Generated from icons/package-check.svg
import { createElement as h, useId } from "react";

export function PackageCheck({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-package-check-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-package-check-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-package-check-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-package-check-window", "d": "M2.85 8.15 11.35 5.05 19.85 8.15 11.35 11.3 2.85 8.15ZM2.85 9.75 10.6 12.61V20.91L2.85 17.91V9.75Z"}), h("g", {"id": id + "-knick-package-check-rear"}, h("path", {"d": "M2.85 8.15 11.35 5.05 19.85 8.15 11.35 11.3 2.85 8.15ZM2.85 9.75 10.6 12.61V20.91L2.85 17.91V9.75Z", "fill": "url(#" + id + "-knick-package-check-metal)"}), h("path", {"d": "M12.1 12.61 19.85 9.75V12.83C19.25 12.56 18.59 12.42 17.9 12.42C15.2 12.42 13.02 14.6 13.02 17.3C13.02 18.38 13.37 19.38 13.97 20.19L12.1 20.91Z", "fill": "url(#" + id + "-knick-package-check-smoke)"}), h("path", {"d": "M14.1 17.3C14.1 15.2 15.8 13.5 17.9 13.5C20 13.5 21.7 15.2 21.7 17.3C21.7 19.4 20 21.1 17.9 21.1C15.8 21.1 14.1 19.4 14.1 17.3ZM16.24 16.93Q16.04 16.73 15.76 16.73Q15.48 16.72 15.28 16.91Q15.08 17.11 15.08 17.39Q15.07 17.67 15.26 17.87L16.69 19.35Q16.89 19.55 17.17 19.55Q17.45 19.56 17.65 19.37Q17.66 19.35 17.67 19.34L20.57 16.24Q20.76 16.04 20.75 15.76Q20.75 15.48 20.54 15.29Q20.34 15.1 20.06 15.11Q19.78 15.11 19.59 15.32L17.17 17.9Z", "fill": "url(#" + id + "-knick-package-check-frost)"}))),
    h("use", {"href": "#" + id + "-knick-package-check-rear"})
  );
}
