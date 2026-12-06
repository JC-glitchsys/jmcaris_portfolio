import { useEffect, useRef } from "react";
import { cancelFrame, frame } from "framer-motion";
import { ReactLenis, type LenisRef } from "lenis/react";

import { usePrefersReducedMotion } from "./sumi/hooks";

export default function SmoothScroll() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const update = ({ timestamp }: { timestamp: number }) => {
      lenisRef.current?.lenis?.raf(timestamp);
    };

    frame.update(update, true);
    return () => cancelFrame(update);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return <ReactLenis root ref={lenisRef} options={{ autoRaf: false, anchors: true }} />;
}
