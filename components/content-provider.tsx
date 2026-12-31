"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { defaultContent, type Content } from "@/lib/data";

const ContentContext = createContext<Content>(defaultContent);

/** Renders instantly with default content, then swaps in live CMS content from Firestore. */
export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<Content>(defaultContent);
  useEffect(() => {
    // Load the Firebase SDK a few seconds after the page has loaded, so it never competes with the first paint or taps.
    // With lazy images "load" fires before the first paint, hence the extra delay. The CMS doc only overrides defaults.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = () => {
      timer = setTimeout(() => import("@/lib/firebase").then((m) => m.loadContent()).then(setContent), 3000);
    };
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
    return () => {
      window.removeEventListener("load", run);
      clearTimeout(timer);
    };
  }, []);
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);
