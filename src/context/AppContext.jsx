import { createContext, useContext } from "react";

// ready: preloader finished → intro animations may start
// scrollTo: smooth scroll (Lenis) to a section id or y position
export const AppContext = createContext({
  ready: false,
  scrollTo: () => {},
});

export const useApp = () => useContext(AppContext);
