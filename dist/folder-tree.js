// Generated from icons/folder-tree.svg
import { createElement as h, useId } from "react";

export function FolderTree({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-folder-tree-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-folder-tree-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-folder-tree-window", "d": "M5.94 7.6V12.71H9.35Q9.7 12.71 9.94 12.96Q10.19 13.2 10.19 13.55Q10.19 13.9 9.94 14.14Q9.7 14.39 9.35 14.39H5.94V18.71H9.35Q9.7 18.71 9.94 18.96Q10.19 19.2 10.19 19.55Q10.19 19.9 9.94 20.14Q9.7 20.39 9.35 20.39H5.1Q4.75 20.39 4.51 20.14Q4.26 19.9 4.26 19.55V7.6Q4.26 7.25 4.51 7.01Q4.75 6.76 5.1 6.76Q5.45 6.76 5.69 7.01Q5.94 7.25 5.94 7.6Z"}), h("g", {"id": id + "-knick-folder-tree-rear"}, h("path", {"d": "M5.94 7.6V12.71H9.35Q9.7 12.71 9.94 12.96Q10.19 13.2 10.19 13.55Q10.19 13.9 9.94 14.14Q9.7 14.39 9.35 14.39H5.94V18.71H9.35Q9.7 18.71 9.94 18.96Q10.19 19.2 10.19 19.55Q10.19 19.9 9.94 20.14Q9.7 20.39 9.35 20.39H5.1Q4.75 20.39 4.51 20.14Q4.26 19.9 4.26 19.55V7.6Q4.26 7.25 4.51 7.01Q4.75 6.76 5.1 6.76Q5.45 6.76 5.69 7.01Q5.94 7.25 5.94 7.6Z", "fill": "url(#" + id + "-knick-folder-tree-smoke)"}), h("path", {"d": "M9.97 11.17H20.23Q21.1 11.17 21.1 12.04V14.35Q21.1 15.22 20.23 15.22H9.97Q9.1 15.22 9.1 14.35V12.04Q9.1 11.17 9.97 11.17ZM2.65 4.7Q2.65 3.9 3.45 3.9H6.35L7.65 5.15H10.65Q11.3 5.15 11.3 5.9V8.82Q11.3 9.47 10.55 9.47H3.38Q2.65 9.47 2.65 8.65ZM9.97 17.55H17.08Q17.95 17.55 17.95 18.42V20.73Q17.95 21.6 17.08 21.6H9.97Q9.1 21.6 9.1 20.73V18.42Q9.1 17.55 9.97 17.55Z", "fill": "url(#" + id + "-knick-folder-tree-metal)"}))),
    h("use", {"href": "#" + id + "-knick-folder-tree-rear"})
  );
}
