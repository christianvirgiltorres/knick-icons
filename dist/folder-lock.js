// Generated from icons/folder-lock.svg
import { createElement as h, useId } from "react";

export function FolderLock({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-folder-lock-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-folder-lock-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-folder-lock-window", "d": "M2.75 7.7Q2.75 5.42 5.11 5.42H9.26L11.23 7.64H18.84Q21.25 7.64 21.25 9.94V12.86C20.37 11.8 19.04 11.13 17.55 11.13C14.89 11.13 12.73 13.29 12.73 15.95C12.73 17.35 13.33 18.62 14.29 19.5H4.55Q2.75 19.5 2.75 17.86Z"}), h("g", {"id": id + "-knick-folder-lock-rear"}, h("path", {"d": "M2.75 7.7Q2.75 5.42 5.11 5.42H9.26L11.23 7.64H18.84Q21.25 7.64 21.25 9.94V12.86C20.37 11.8 19.04 11.13 17.55 11.13C14.89 11.13 12.73 13.29 12.73 15.95C12.73 17.35 13.33 18.62 14.29 19.5H4.55Q2.75 19.5 2.75 17.86Z", "fill": "url(#" + id + "-knick-folder-lock-smoke)"}), h("path", {"d": "M13.75 15.95C13.75 13.85 15.45 12.15 17.55 12.15C19.65 12.15 21.35 13.85 21.35 15.95C21.35 18.05 19.65 19.75 17.55 19.75C15.45 19.75 13.75 18.05 13.75 15.95ZM19.25 15.54V14.75Q19.25 13.05 17.55 13.05Q15.85 13.05 15.85 14.75V15.54Q15.5 15.65 15.5 16.11V17.79Q15.5 18.4 16.11 18.4H18.99Q19.6 18.4 19.6 17.79V16.11Q19.6 15.65 19.25 15.54ZM16.75 15.5V14.75Q16.75 13.95 17.55 13.95Q18.35 13.95 18.35 14.75V15.5Z", "fill": "url(#" + id + "-knick-folder-lock-metal)"}))),
    h("use", {"href": "#" + id + "-knick-folder-lock-rear"})
  );
}
