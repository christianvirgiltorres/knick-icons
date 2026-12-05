// Generated from icons/code-inline.svg
import { createElement as h, useId } from "react";

export function CodeInline({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-code-inline-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-code-inline-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-code-inline-window", "d": "M2.85 11.31H5.45Q5.74 11.31 5.94 11.51Q6.14 11.71 6.14 12Q6.14 12.29 5.94 12.49Q5.74 12.69 5.45 12.69H2.85Q2.56 12.69 2.36 12.49Q2.16 12.29 2.16 12Q2.16 11.71 2.36 11.51Q2.56 11.31 2.85 11.31ZM18.55 11.31H21.15Q21.44 11.31 21.64 11.51Q21.84 11.71 21.84 12Q21.84 12.29 21.64 12.49Q21.44 12.69 21.15 12.69H18.55Q18.26 12.69 18.06 12.49Q17.86 12.29 17.86 12Q17.86 11.71 18.06 11.51Q18.26 11.31 18.55 11.31Z"}), h("g", {"id": id + "-knick-code-inline-rear"}, h("path", {"d": "M2.85 11.31H5.45Q5.74 11.31 5.94 11.51Q6.14 11.71 6.14 12Q6.14 12.29 5.94 12.49Q5.74 12.69 5.45 12.69H2.85Q2.56 12.69 2.36 12.49Q2.16 12.29 2.16 12Q2.16 11.71 2.36 11.51Q2.56 11.31 2.85 11.31ZM18.55 11.31H21.15Q21.44 11.31 21.64 11.51Q21.84 11.71 21.84 12Q21.84 12.29 21.64 12.49Q21.44 12.69 21.15 12.69H18.55Q18.26 12.69 18.06 12.49Q17.86 12.29 17.86 12Q17.86 11.71 18.06 11.51Q18.26 11.31 18.55 11.31Z", "fill": "url(#" + id + "-knick-code-inline-smoke)"}), h("path", {"d": "M8.5 6.6H15.5Q17.8 6.6 17.8 8.9V15.1Q17.8 17.4 15.5 17.4H8.5Q6.2 17.4 6.2 15.1V8.9Q6.2 6.6 8.5 6.6ZM14.46 9.38Q14.31 9.19 14.07 9.16Q13.82 9.14 13.63 9.29Q13.44 9.44 13.41 9.68Q13.39 9.93 13.54 10.12L15.04 12L13.54 13.88Q13.39 14.07 13.41 14.32Q13.44 14.56 13.63 14.71Q13.82 14.86 14.07 14.84Q14.31 14.81 14.46 14.62L16.26 12.37Q16.56 12 16.26 11.63ZM10.46 10.12Q10.61 9.93 10.59 9.68Q10.56 9.44 10.37 9.29Q10.18 9.14 9.93 9.16Q9.69 9.19 9.54 9.38L7.74 11.63Q7.44 12 7.74 12.37L9.54 14.62Q9.69 14.81 9.93 14.84Q10.18 14.86 10.37 14.71Q10.56 14.56 10.59 14.32Q10.61 14.07 10.46 13.88L8.96 12Z", "fill": "url(#" + id + "-knick-code-inline-metal)"}))),
    h("use", {"href": "#" + id + "-knick-code-inline-rear"})
  );
}
