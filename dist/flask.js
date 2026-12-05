// Generated from icons/flask.svg
import { createElement as h, useId } from "react";

export function Flask({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-flask-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-flask-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-flask-window", "d": "M8.25 2.6H15.75Q16.6 2.6 16.6 3.45Q16.6 4.3 15.75 4.3H14.9V9.35L19.9 17.05Q20.84 18.81 20.33 19.85Q19.84 20.86 18 21.2H6Q4.16 20.86 3.67 19.85Q3.16 18.81 4.1 17.05L9.1 9.35V4.3H8.25Q7.4 4.3 7.4 3.45Q7.4 2.6 8.25 2.6ZM10.8 4.3V9.85L5.7 17.95Q5.26 18.75 5.5 19.14Q5.69 19.46 6.35 19.5H17.65Q18.31 19.46 18.5 19.14Q18.74 18.75 18.3 17.95L13.2 9.85V4.3Z"}), h("g", {"id": id + "-knick-flask-rear"}, h("path", {"d": "M8.25 2.6H15.75Q16.6 2.6 16.6 3.45Q16.6 4.3 15.75 4.3H14.9V9.35L19.9 17.05Q20.84 18.81 20.33 19.85Q19.84 20.86 18 21.2H6Q4.16 20.86 3.67 19.85Q3.16 18.81 4.1 17.05L9.1 9.35V4.3H8.25Q7.4 4.3 7.4 3.45Q7.4 2.6 8.25 2.6ZM10.8 4.3V9.85L5.7 17.95Q5.26 18.75 5.5 19.14Q5.69 19.46 6.35 19.5H17.65Q18.31 19.46 18.5 19.14Q18.74 18.75 18.3 17.95L13.2 9.85V4.3Z", "fill": "url(#" + id + "-knick-flask-metal)"}), h("path", {"d": "M7.1 13.65Q9.25 12.6 11.6 13.77Q13.95 14.94 16.9 13.65L19.25 17.5Q20.21 19.14 17.97 19.53H6.03Q3.8 19.14 4.75 17.5L7.1 13.65Z", "fill": "url(#" + id + "-knick-flask-frost)"}))),
    h("use", {"href": "#" + id + "-knick-flask-rear"})
  );
}
