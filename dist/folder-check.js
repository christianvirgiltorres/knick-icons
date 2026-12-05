// Generated from icons/folder-check.svg
import { createElement as h, useId } from "react";

export function FolderCheck({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-folder-check-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-folder-check-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-folder-check-window", "d": "M2.75 7.7Q2.75 5.42 5.11 5.42H9.26L11.23 7.64H18.84Q21.25 7.64 21.25 9.94V12.86C20.37 11.8 19.04 11.13 17.55 11.13C14.89 11.13 12.73 13.29 12.73 15.95C12.73 17.35 13.33 18.62 14.29 19.5H4.55Q2.75 19.5 2.75 17.86Z"}), h("g", {"id": id + "-knick-folder-check-rear"}, h("path", {"d": "M2.75 7.7Q2.75 5.42 5.11 5.42H9.26L11.23 7.64H18.84Q21.25 7.64 21.25 9.94V12.86C20.37 11.8 19.04 11.13 17.55 11.13C14.89 11.13 12.73 13.29 12.73 15.95C12.73 17.35 13.33 18.62 14.29 19.5H4.55Q2.75 19.5 2.75 17.86Z", "fill": "url(#" + id + "-knick-folder-check-smoke)"}), h("path", {"d": "M13.75 15.95C13.75 13.85 15.45 12.15 17.55 12.15C19.65 12.15 21.35 13.85 21.35 15.95C21.35 18.05 19.65 19.75 17.55 19.75C15.45 19.75 13.75 18.05 13.75 15.95ZM15.92 15.52Q15.72 15.32 15.44 15.33Q15.16 15.33 14.97 15.53Q14.77 15.73 14.78 16.01Q14.78 16.29 14.98 16.48L16.43 17.9Q16.63 18.1 16.91 18.09Q17.19 18.09 17.38 17.89Q17.39 17.88 17.4 17.88L20.05 14.98Q20.24 14.77 20.22 14.49Q20.21 14.21 20.01 14.02Q19.8 13.83 19.52 13.85Q19.24 13.86 19.05 14.06L16.87 16.45Z", "fill": "url(#" + id + "-knick-folder-check-metal)"}))),
    h("use", {"href": "#" + id + "-knick-folder-check-rear"})
  );
}
