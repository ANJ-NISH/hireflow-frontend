import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SETTLE_MS = 1500;

export default function ScrollManager() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      if (key !== "default") window.scrollTo(0, 0);
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    const scrollToTarget = () => document.getElementById(id)?.scrollIntoView({ block: "start" });

    scrollToTarget();

    let stopped = false;
    const observer = new ResizeObserver(() => {
      if (!stopped) scrollToTarget();
    });
    observer.observe(document.body);

    const userEvents = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    const stop = () => {
      stopped = true;
      observer.disconnect();
    };

    userEvents.forEach((name) => window.addEventListener(name, stop, { passive: true, once: true }));
    const timer = setTimeout(stop, SETTLE_MS);

    return () => {
      stop();
      clearTimeout(timer);
      userEvents.forEach((name) => window.removeEventListener(name, stop));
    };
  }, [key, hash]);

  return null;
}