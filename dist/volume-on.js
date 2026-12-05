// Generated from icons/volume-on.svg
import { createElement as h, useId } from "react";

export function VolumeOn({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-volume-on-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("linearGradient", {"id": id + "-knick-volume-on-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-volume-on-window", "d": "M3.55 9.05H6.55L11.52 5.04C12.23 4.45 13.05 4.8 13.05 5.72V18.28C13.05 19.2 12.23 19.55 11.52 18.96L6.55 14.95H3.55Q2.3 14.95 2.3 13.7V10.3Q2.3 9.05 3.55 9.05Z"}), h("g", {"id": id + "-knick-volume-on-rear"}, h("path", {"d": "M3.55 9.05H6.55L11.52 5.04C12.23 4.45 13.05 4.8 13.05 5.72V18.28C13.05 19.2 12.23 19.55 11.52 18.96L6.55 14.95H3.55Q2.3 14.95 2.3 13.7V10.3Q2.3 9.05 3.55 9.05Z", "fill": "url(#" + id + "-knick-volume-on-frost)"}), h("path", {"d": "M15.68 9.02C16.22 8.67 16.8 8.84 17.14 9.32C18.43 11.09 18.43 12.91 17.14 14.68C16.8 15.16 16.22 15.33 15.68 14.98C15.24 14.68 15.18 14.09 15.5 13.61C16.27 12.52 16.27 11.48 15.5 10.39C15.18 9.91 15.24 9.32 15.68 9.02ZM18.68 6.05C19.16 5.72 19.77 5.85 20.13 6.31C22.83 9.87 22.83 14.13 20.13 17.69C19.77 18.15 19.16 18.28 18.68 17.95C18.21 17.62 18.15 17.04 18.47 16.57C20.66 13.7 20.66 10.3 18.47 7.43C18.15 6.96 18.21 6.38 18.68 6.05Z", "fill": "url(#" + id + "-knick-volume-on-metal)"}))),
    h("use", {"href": "#" + id + "-knick-volume-on-rear"})
  );
}
