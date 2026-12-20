import type Lenis from "lenis";

// One smooth-scroll instance for the whole site, so the menu can pause it and the header can listen to it.
let instance: Lenis | null = null;

export const getLenis = () => instance;
export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};
