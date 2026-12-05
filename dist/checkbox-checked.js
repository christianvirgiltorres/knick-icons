// Generated from icons/checkbox-checked.svg
import { createElement as h, useId } from "react";

export function CheckboxChecked({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-checkbox-checked-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-checkbox-checked-window", "d": "M6.7 2.8H17.3C19.45 2.8 21.2 4.55 21.2 6.7V17.3C21.2 19.45 19.45 21.2 17.3 21.2H6.7C4.55 21.2 2.8 19.45 2.8 17.3V6.7C2.8 4.55 4.55 2.8 6.7 2.8ZM6.7 4.95C5.73 4.95 4.95 5.73 4.95 6.7V17.3C4.95 18.27 5.73 19.05 6.7 19.05H17.3C18.27 19.05 19.05 18.27 19.05 17.3V6.7C19.05 5.73 18.27 4.95 17.3 4.95ZM7.17 12.49Q6.58 11.77 7.25 11.12Q7.94 10.45 8.61 11.12L10.42 12.93L15.2 8.15Q15.91 7.43 16.59 8.12Q17.3 8.82 16.59 9.55L11.12 15.03Q10.41 15.73 9.71 15.03Z"}), h("g", {"id": id + "-knick-checkbox-checked-rear"}, h("path", {"d": "M6.7 2.8H17.3C19.45 2.8 21.2 4.55 21.2 6.7V17.3C21.2 19.45 19.45 21.2 17.3 21.2H6.7C4.55 21.2 2.8 19.45 2.8 17.3V6.7C2.8 4.55 4.55 2.8 6.7 2.8ZM6.7 4.95C5.73 4.95 4.95 5.73 4.95 6.7V17.3C4.95 18.27 5.73 19.05 6.7 19.05H17.3C18.27 19.05 19.05 18.27 19.05 17.3V6.7C19.05 5.73 18.27 4.95 17.3 4.95Z", "fill": "url(#" + id + "-knick-checkbox-checked-metal)"}), h("path", {"d": "M7.17 12.49Q6.58 11.77 7.25 11.12Q7.94 10.45 8.61 11.12L10.42 12.93L15.2 8.15Q15.91 7.43 16.59 8.12Q17.3 8.82 16.59 9.55L11.12 15.03Q10.41 15.73 9.71 15.03Z", "fill": "url(#" + id + "-knick-checkbox-checked-metal)"}))),
    h("use", {"href": "#" + id + "-knick-checkbox-checked-rear"})
  );
}
