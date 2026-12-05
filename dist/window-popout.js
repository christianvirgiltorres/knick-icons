// Generated from icons/window-popout.svg
import { createElement as h, useId } from "react";

export function WindowPopout({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-window-popout-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-window-popout-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-window-popout-window", "d": "M11.3 5.39H5.45Q5.26 5.39 5.26 5.58V18.7Q5.26 18.89 5.45 18.89H18.55Q18.74 18.89 18.74 18.7V12.85Q18.74 12.46 19.02 12.19Q19.29 11.91 19.68 11.91Q20.07 11.91 20.34 12.19Q20.62 12.46 20.62 12.85V18.7Q20.62 20.77 18.55 20.77H5.45Q3.38 20.77 3.38 18.7V5.58Q3.38 3.51 5.45 3.51H11.3Q11.69 3.51 11.96 3.79Q12.24 4.06 12.24 4.45Q12.24 4.84 11.96 5.11Q11.69 5.39 11.3 5.39Z"}), h("g", {"id": id + "-knick-window-popout-rear"}, h("path", {"d": "M11.3 5.39H5.45Q5.26 5.39 5.26 5.58V18.7Q5.26 18.89 5.45 18.89H18.55Q18.74 18.89 18.74 18.7V12.85Q18.74 12.46 19.02 12.19Q19.29 11.91 19.68 11.91Q20.07 11.91 20.34 12.19Q20.62 12.46 20.62 12.85V18.7Q20.62 20.77 18.55 20.77H5.45Q3.38 20.77 3.38 18.7V5.58Q3.38 3.51 5.45 3.51H11.3Q11.69 3.51 11.96 3.79Q12.24 4.06 12.24 4.45Q12.24 4.84 11.96 5.11Q11.69 5.39 11.3 5.39Z", "fill": "url(#" + id + "-knick-window-popout-metal)"}), h("path", {"d": "M11.5 11.01 17.63 4.84H14.85Q14.44 4.84 14.15 4.55Q13.86 4.26 13.86 3.85Q13.86 3.44 14.15 3.15Q14.44 2.86 14.85 2.86H20L20 2.86Q20.2 2.86 20.38 2.94Q20.55 3.01 20.69 3.15Q20.7 3.15 20.7 3.15Q20.84 3.29 20.91 3.46Q20.98 3.64 20.98 3.85L20.99 3.85V9Q20.99 9.41 20.7 9.7Q20.41 9.98 20 9.98Q19.59 9.98 19.3 9.7Q19.01 9.41 19.01 9V6.24L12.9 12.39Q12.61 12.68 12.2 12.68Q11.8 12.69 11.51 12.4Q11.22 12.11 11.22 11.7Q11.21 11.3 11.5 11.01Z", "fill": "url(#" + id + "-knick-window-popout-frost)"}))),
    h("use", {"href": "#" + id + "-knick-window-popout-rear"})
  );
}
