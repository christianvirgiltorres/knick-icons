// Generated from icons/volume-off.svg
import { createElement as h, useId } from "react";

export function VolumeOff({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-volume-off-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("linearGradient", {"id": id + "-knick-volume-off-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-volume-off-window", "d": "M3.55 9.05H6.55L11.52 5.04C12.23 4.45 13.05 4.8 13.05 5.72V18.28C13.05 19.2 12.23 19.55 11.52 18.96L6.55 14.95H3.55Q2.3 14.95 2.3 13.7V10.3Q2.3 9.05 3.55 9.05Z"}), h("g", {"id": id + "-knick-volume-off-rear"}, h("path", {"d": "M3.55 9.05H6.55L11.52 5.04C12.23 4.45 13.05 4.8 13.05 5.72V18.28C13.05 19.2 12.23 19.55 11.52 18.96L6.55 14.95H3.55Q2.3 14.95 2.3 13.7V10.3Q2.3 9.05 3.55 9.05Z", "fill": "url(#" + id + "-knick-volume-off-frost)"}), h("path", {"d": "M15.74 8.88C16.15 8.47 16.79 8.47 17.2 8.88C18.73 10.42 20.27 11.95 21.8 13.49C22.21 13.9 22.21 14.55 21.8 14.96C21.39 15.37 20.74 15.37 20.33 14.96C18.8 13.42 17.27 11.89 15.74 10.35C15.33 9.94 15.33 9.29 15.74 8.88ZM20.33 8.88C20.74 8.47 21.39 8.47 21.8 8.88C22.21 9.29 22.21 9.94 21.8 10.35C20.27 11.89 18.73 13.42 17.2 14.96C16.79 15.37 16.15 15.37 15.74 14.96C15.33 14.55 15.33 13.9 15.74 13.49C17.27 11.95 18.8 10.42 20.33 8.88Z", "fill": "url(#" + id + "-knick-volume-off-metal)"}))),
    h("use", {"href": "#" + id + "-knick-volume-off-rear"})
  );
}
