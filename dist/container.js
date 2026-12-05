// Generated from icons/container.svg
import { createElement as h, useId } from "react";

export function Container({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-container-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-container-window", "d": "M4.55 6.1H19.45Q21.5 6.1 21.5 8.15V15.85Q21.5 17.9 19.45 17.9H4.55Q2.5 17.9 2.5 15.85V8.15Q2.5 6.1 4.55 6.1ZM17.71 8.35Q17.15 8.35 17.15 8.91V15.09Q17.15 15.65 17.71 15.65H18.04Q18.6 15.65 18.6 15.09V8.91Q18.6 8.35 18.04 8.35ZM6.01 8.35Q5.45 8.35 5.45 8.91V15.09Q5.45 15.65 6.01 15.65H6.34Q6.9 15.65 6.9 15.09V8.91Q6.9 8.35 6.34 8.35ZM9.91 8.35Q9.35 8.35 9.35 8.91V15.09Q9.35 15.65 9.91 15.65H10.24Q10.8 15.65 10.8 15.09V8.91Q10.8 8.35 10.24 8.35ZM13.81 8.35Q13.25 8.35 13.25 8.91V15.09Q13.25 15.65 13.81 15.65H14.14Q14.7 15.65 14.7 15.09V8.91Q14.7 8.35 14.14 8.35Z"}), h("g", {"id": id + "-knick-container-rear"}, h("path", {"d": "M4.55 6.1H19.45Q21.5 6.1 21.5 8.15V15.85Q21.5 17.9 19.45 17.9H4.55Q2.5 17.9 2.5 15.85V8.15Q2.5 6.1 4.55 6.1ZM17.71 8.35Q17.15 8.35 17.15 8.91V15.09Q17.15 15.65 17.71 15.65H18.04Q18.6 15.65 18.6 15.09V8.91Q18.6 8.35 18.04 8.35ZM6.01 8.35Q5.45 8.35 5.45 8.91V15.09Q5.45 15.65 6.01 15.65H6.34Q6.9 15.65 6.9 15.09V8.91Q6.9 8.35 6.34 8.35ZM9.91 8.35Q9.35 8.35 9.35 8.91V15.09Q9.35 15.65 9.91 15.65H10.24Q10.8 15.65 10.8 15.09V8.91Q10.8 8.35 10.24 8.35ZM13.81 8.35Q13.25 8.35 13.25 8.91V15.09Q13.25 15.65 13.81 15.65H14.14Q14.7 15.65 14.7 15.09V8.91Q14.7 8.35 14.14 8.35Z", "fill": "url(#" + id + "-knick-container-metal)"}))),
    h("use", {"href": "#" + id + "-knick-container-rear"})
  );
}
