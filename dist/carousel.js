// Generated from icons/carousel.svg
import { createElement as h, useId } from "react";

export function Carousel({ size = 24, title, ...props } = {}) {
  const id = useId();
  const named = Boolean(title || props["aria-label"] || props["aria-labelledby"]);
  return h("svg", {
    xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", width: size, height: size,
    focusable: false, role: named ? "img" : undefined, "aria-hidden": named ? undefined : true,
    "aria-labelledby": title && !props["aria-label"] ? id + "-title" : undefined, ...props
  },
    title ? h("title", { id: id + "-title" }, title) : null,
    h("defs", null, h("linearGradient", {"id": id + "-knick-carousel-smoke", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#a9a9b4"}), h("stop", {"offset": ".5", "stopColor": "#777784"}), h("stop", {"offset": "1", "stopColor": "#4e4e58"})), h("linearGradient", {"id": id + "-knick-carousel-metal", "gradientUnits": "userSpaceOnUse", "x1": "6", "y1": "3", "x2": "17", "y2": "21"}, h("stop", {"offset": "0", "stopColor": "#c4c4cb"}), h("stop", {"offset": ".5", "stopColor": "#8f8f9a"}), h("stop", {"offset": "1", "stopColor": "#585863"})), h("path", {"id": id + "-knick-carousel-window", "d": "M3.35 6H4.3Q5.3 6 5.3 7V15.05Q5.3 16.05 4.3 16.05H3.35Q2.35 16.05 2.35 15.05V7Q2.35 6 3.35 6ZM19.7 6H20.65Q21.65 6 21.65 7V15.05Q21.65 16.05 20.65 16.05H19.7Q18.7 16.05 18.7 15.05V7Q18.7 6 19.7 6Z"}), h("g", {"id": id + "-knick-carousel-rear"}, h("path", {"d": "M3.35 6H4.3Q5.3 6 5.3 7V15.05Q5.3 16.05 4.3 16.05H3.35Q2.35 16.05 2.35 15.05V7Q2.35 6 3.35 6ZM19.7 6H20.65Q21.65 6 21.65 7V15.05Q21.65 16.05 20.65 16.05H19.7Q18.7 16.05 18.7 15.05V7Q18.7 6 19.7 6Z", "fill": "url(#" + id + "-knick-carousel-smoke)"}), h("path", {"d": "M8.38 4.45H15.62Q17.5 4.45 17.5 6.33V15.62Q17.5 17.5 15.62 17.5H8.38Q6.5 17.5 6.5 15.62V6.33Q6.5 4.45 8.38 4.45ZM8.38 6.1Q8.15 6.1 8.15 6.33V15.62Q8.15 15.85 8.38 15.85H15.62Q15.85 15.85 15.85 15.62V6.33Q15.85 6.1 15.62 6.1ZM11.03 20C11.03 19.46 11.46 19.03 12 19.03C12.54 19.03 12.97 19.46 12.97 20C12.97 20.54 12.54 20.97 12 20.97C11.46 20.97 11.03 20.54 11.03 20ZM7.87 20C7.87 19.54 8.24 19.17 8.7 19.17C9.16 19.17 9.53 19.54 9.53 20C9.53 20.46 9.16 20.83 8.7 20.83C8.24 20.83 7.87 20.46 7.87 20ZM14.47 20C14.47 19.54 14.84 19.17 15.3 19.17C15.76 19.17 16.13 19.54 16.13 20C16.13 20.46 15.76 20.83 15.3 20.83C14.84 20.83 14.47 20.46 14.47 20Z", "fill": "url(#" + id + "-knick-carousel-metal)"}))),
    h("use", {"href": "#" + id + "-knick-carousel-rear"})
  );
}
