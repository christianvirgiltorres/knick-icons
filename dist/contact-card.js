// Generated from icons/contact-card.svg
import { createElement as h, useId } from "react";

export function ContactCard({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-contact-card-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-contact-card-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-contact-card-window", "d": "M4.6 5.25H19.4Q21.75 5.25 21.75 7.6V16.4Q21.75 18.75 19.4 18.75H4.6Q2.25 18.75 2.25 16.4V7.6Q2.25 5.25 4.6 5.25ZM4.6 6.95Q3.95 6.95 3.95 7.6V16.4Q3.95 17.05 4.6 17.05H19.4Q20.05 17.05 20.05 16.4V7.6Q20.05 6.95 19.4 6.95Z"}), h("g", {"id": id + "-knick-contact-card-rear"}, h("path", {"d": "M4.6 5.25H19.4Q21.75 5.25 21.75 7.6V16.4Q21.75 18.75 19.4 18.75H4.6Q2.25 18.75 2.25 16.4V7.6Q2.25 5.25 4.6 5.25ZM4.6 6.95Q3.95 6.95 3.95 7.6V16.4Q3.95 17.05 4.6 17.05H19.4Q20.05 17.05 20.05 16.4V7.6Q20.05 6.95 19.4 6.95Z", "fill": "url(#" + id + "-knick-contact-card-smoke)"}), h("path", {"d": "M4.98 15.2Q5.2 12.6 8.05 12.6Q10.9 12.6 11.12 15.2ZM6.25 10.4C6.25 9.41 7.06 8.6 8.05 8.6C9.04 8.6 9.85 9.41 9.85 10.4C9.85 11.39 9.04 12.2 8.05 12.2C7.06 12.2 6.25 11.39 6.25 10.4ZM13.2 9.53H18Q18.28 9.53 18.47 9.73Q18.66 9.92 18.66 10.2Q18.66 10.48 18.47 10.67Q18.28 10.86 18 10.86H13.2Q12.92 10.86 12.73 10.67Q12.53 10.48 12.53 10.2Q12.53 9.92 12.73 9.73Q12.92 9.53 13.2 9.53ZM13.2 13.34H17Q17.28 13.34 17.47 13.53Q17.67 13.72 17.67 14Q17.67 14.28 17.47 14.47Q17.28 14.66 17 14.66H13.2Q12.92 14.66 12.73 14.47Q12.53 14.28 12.53 14Q12.53 13.72 12.73 13.53Q12.92 13.34 13.2 13.34Z", "fill": "url(#" + id + "-knick-contact-card-metal)"}))),
    h("use", {"href": "#" + id + "-knick-contact-card-rear"})
  );
}
