"use client";
import { useEffect, useRef, type HTMLAttributes } from "react";

/** Fades + slides children in once when scrolled into view (CSS transition, see .reveal in globals.css). */
export function FadeIn({ delay = 0, className = "", style, ...props }: HTMLAttributes<HTMLDivElement> & { delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("is-visible");
        io.disconnect();
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}s`, ...style }} {...props} />;
}
