// Generated from icons/blockquote.svg
import { createElement as h, useId } from "react";

export function Blockquote({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-blockquote-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-blockquote-window", "d": "M3.2 12.4C3.2 8.27 5.43 5.34 9.25 5.1L9.61 6.73Q6.84 7.49 6.53 10.56H9.4Q10.45 10.56 10.45 11.64V17.59Q10.45 18.65 9.4 18.65H4.25Q3.2 18.65 3.2 17.59ZM13.4 12.4C13.4 8.27 15.63 5.34 19.45 5.1L19.81 6.73Q17.04 7.49 16.73 10.56H19.6Q20.65 10.56 20.65 11.64V17.59Q20.65 18.65 19.6 18.65H14.45Q13.4 18.65 13.4 17.59Z"}), h("g", {"id": id + "-knick-blockquote-rear"}, h("path", {"d": "M3.2 12.4C3.2 8.27 5.43 5.34 9.25 5.1L9.61 6.73Q6.84 7.49 6.53 10.56H9.4Q10.45 10.56 10.45 11.64V17.59Q10.45 18.65 9.4 18.65H4.25Q3.2 18.65 3.2 17.59ZM13.4 12.4C13.4 8.27 15.63 5.34 19.45 5.1L19.81 6.73Q17.04 7.49 16.73 10.56H19.6Q20.65 10.56 20.65 11.64V17.59Q20.65 18.65 19.6 18.65H14.45Q13.4 18.65 13.4 17.59Z", "fill": "url(#" + id + "-knick-blockquote-metal)"}))),
    h("use", {"href": "#" + id + "-knick-blockquote-rear"})
  );
}
