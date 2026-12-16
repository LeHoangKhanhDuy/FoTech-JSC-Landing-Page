import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export const demoOrder = { count: 3, discount: 10000 };
const steps = [
  { target: 0, count: 0, discount: 0, duration: 1150 },
  { target: 1, count: 1, discount: 0, duration: 1250 },
  { target: 2, count: 2, discount: 0, duration: 1250 },
  { target: "discount", count: 3, discount: 0, duration: 1350 },
  { target: "pay", ...demoOrder, duration: 1650 },
  { target: "paid", ...demoOrder, duration: 2200 },
  { target: "reset", count: 0, discount: 0, duration: 550 },
] as const;

export function usePosDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!inView || paused || reducedMotion) return;

    let timer: number;
    function schedule() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      timer = window.setTimeout(() => setIndex((i) => (i + 1) % steps.length), steps[index].duration);
    }

    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [inView, paused, reducedMotion, index]);

  return {
    ref,
    paused,
    toggle: () => setPaused((value) => !value),
    reducedMotion,
    step: reducedMotion ? { ...demoOrder, target: null, duration: 0 } : steps[index],
  };
}
