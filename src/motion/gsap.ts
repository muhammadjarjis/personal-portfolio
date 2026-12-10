import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/** The one shared ease for big moves (curtain, marquee settle). */
export const EASE = "portfolio";

let registered = false;

/** Call from client effects only; safe to call many times. */
export const registerPlugins = (): void => {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase);
  CustomEase.create(EASE, "0.76,0,0.24,1");
  registered = true;
};

export { gsap, ScrollTrigger, SplitText };
