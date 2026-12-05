// Generated from icons/book-open.svg
import { createElement as h, useId } from "react";

export function BookOpen({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-book-open-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("linearGradient", {"id": id + "-knick-book-open-frost", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#e1e1e7"}), h("stop", {"offset": ".5", "stopColor": "#adaeb8"}), h("stop", {"offset": "1", "stopColor": "#757683"})), h("path", {"id": id + "-knick-book-open-window", "d": "M12.77 7.02Q12.77 6.7 12.55 6.47Q12.4 6.32 12.21 6.27Q16.37 3.75 20.98 5.12V18.9Q16.25 17.2 12 19.68Q7.75 17.2 3.02 18.9V5.12Q7.63 3.75 11.79 6.27Q11.6 6.32 11.45 6.47Q11.23 6.7 11.23 7.02V18.7Q11.23 19.02 11.45 19.25Q11.68 19.47 12 19.47Q12.32 19.47 12.55 19.25Q12.77 19.02 12.77 18.7Z"}), h("g", {"id": id + "-knick-book-open-rear"}, h("path", {"d": "M12.77 7.02Q12.77 6.7 12.55 6.47Q12.4 6.32 12.21 6.27Q16.37 3.75 20.98 5.12V18.9Q16.25 17.2 12 19.68Q7.75 17.2 3.02 18.9V5.12Q7.63 3.75 11.79 6.27Q11.6 6.32 11.45 6.47Q11.23 6.7 11.23 7.02V18.7Q11.23 19.02 11.45 19.25Q11.68 19.47 12 19.47Q12.32 19.47 12.55 19.25Q12.77 19.02 12.77 18.7Z", "fill": "url(#" + id + "-knick-book-open-metal)"}), h("path", {"d": "M14.14 12.04Q16.42 10.91 18.65 11.51Q18.9 11.57 18.99 11.73Q19.08 11.89 19.01 12.13Q18.88 12.62 18.39 12.49Q16.52 11.99 14.6 12.96Q14.14 13.18 13.91 12.73Q13.69 12.27 14.14 12.04ZM14.14 8.69Q16.42 7.56 18.65 8.16Q19.14 8.29 19.01 8.78Q18.95 9.03 18.79 9.12Q18.63 9.21 18.39 9.14Q16.52 8.64 14.6 9.61Q14.14 9.83 13.91 9.38Q13.69 8.92 14.14 8.69ZM5.35 8.16Q7.58 7.56 9.86 8.69Q10.31 8.92 10.09 9.38Q9.86 9.83 9.4 9.61Q7.48 8.64 5.61 9.14Q5.12 9.27 4.99 8.78Q4.92 8.54 5.01 8.38Q5.1 8.22 5.35 8.16ZM5.35 11.51Q7.58 10.91 9.86 12.04Q10.31 12.27 10.09 12.73Q9.86 13.18 9.4 12.96Q7.48 11.99 5.61 12.49Q5.12 12.62 4.99 12.13Q4.92 11.89 5.01 11.73Q5.1 11.57 5.35 11.51Z", "fill": "url(#" + id + "-knick-book-open-frost)"}))),
    h("use", {"href": "#" + id + "-knick-book-open-rear"})
  );
}
