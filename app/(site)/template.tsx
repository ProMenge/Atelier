import { ViewTransition } from "react";

// MOTION #6 Section Cut. A template remounts on every route change, so each page enters and exits here
// instead of being wrapped one by one. Menu links ("from-menu") and filters ("filter") opt out: the menu
// plays its own close, and a filter is not a new page. Back/Forward never runs view transitions.
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{ default: "cut-in", "from-menu": "none", filter: "none" }}
      exit={{ default: "cut-out", "from-menu": "none", filter: "none" }}
      default="none"
    >
      <div>{children}</div>
    </ViewTransition>
  );
}
