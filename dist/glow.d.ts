import type { ImgHTMLAttributes, ReactElement } from "react";
export type GlowVariant = "outer" | "inner" | "both";
export type GlowSurface = "dark" | "light";
export type GlowIconName = "add" | "airplane" | "anchor" | "archive" | "arrow-clockwise" | "arrow-counterclockwise" | "arrow-down" | "arrow-left" | "arrow-redo" | "arrow-right" | "arrow-sync" | "arrow-undo" | "arrow-up" | "balloon" | "beach" | "bed" | "bell-off" | "bell" | "bone" | "book" | "bookmark" | "bot" | "briefcase" | "broom" | "bug" | "building" | "calculator" | "calendar" | "camera" | "campfire" | "cart" | "checkbox-checked" | "checkbox" | "checkmark" | "chevron-down" | "chevron-left" | "chevron-right" | "chevron-up" | "clipboard" | "clock" | "confetti" | "copy" | "credit-card" | "cube" | "dashboard" | "delete" | "diamond" | "dismiss" | "door" | "download" | "drag" | "drop" | "dumbbell" | "earth" | "edit" | "emoji-laugh" | "emoji" | "eraser" | "error-circle" | "export" | "eye-off" | "eye" | "fan" | "fast-forward" | "feather" | "file" | "filter" | "flash" | "flashlight" | "folder" | "food" | "full-screen-maximize" | "full-screen-minimize" | "gas" | "ghost" | "gift" | "glasses" | "globe" | "grid" | "hamburger" | "handshake" | "headphones" | "headset" | "heart" | "help-circle" | "home" | "ice-cream" | "image" | "inbox" | "info-circle" | "key" | "laptop" | "lasso" | "leaf" | "lightbulb" | "link" | "list" | "lock" | "magnet" | "mail" | "map" | "megaphone" | "message" | "money" | "more-circle" | "more" | "music-note-2" | "open" | "options" | "palette" | "paperclip" | "parachute" | "pause" | "people" | "person" | "phone" | "pin-globe" | "pin" | "play-circle" | "play" | "power" | "premium" | "puzzle-piece" | "qr-code" | "radio-button-empty" | "radio-button" | "rating" | "receipt" | "record" | "replay" | "restore" | "reward" | "rewind" | "rocket" | "rss" | "sailboat" | "save" | "saved" | "scooter" | "search" | "send" | "settings" | "share" | "shield-check" | "sign-in" | "sign-out" | "sort" | "star" | "stop-circle" | "subtract" | "success-circle" | "tag" | "toggle-left" | "trophy" | "umbrella" | "unlock" | "upload" | "volume-off" | "volume-on" | "warning" | "weather-moon" | "windmill";
export declare const GLOW_VARIANTS: readonly GlowVariant[];
export interface GlowSrcOptions {
  /** Surface the icon sits on. Light files use a graphite glow. Default "dark". */
  surface?: GlowSurface;
  /** The still frame without animation. Default false. */
  still?: boolean;
  /** URL of the folder you serve knick-icons/glow from. Default "/icons-glow". */
  base?: string;
}
export declare function glowSrc(name: GlowIconName, variant?: GlowVariant, options?: GlowSrcOptions): string;
export type GlowIconProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "width" | "height" | "children"> & {
  name: GlowIconName;
  variant?: GlowVariant;
  surface?: GlowSurface;
  /** Size of the icon in px. The glow is drawn around it without changing layout. Default 24. */
  size?: number;
  base?: string;
};
export declare function GlowIcon(props: GlowIconProps): ReactElement;
export declare function OuterGlow(props: Omit<GlowIconProps, "variant">): ReactElement;
export declare function InnerGlow(props: Omit<GlowIconProps, "variant">): ReactElement;
export declare function BothGlow(props: Omit<GlowIconProps, "variant">): ReactElement;
