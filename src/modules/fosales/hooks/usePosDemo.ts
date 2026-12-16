import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "framer-motion";
import { posSteps } from "../data/posDemo";

export function usePosDemo() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [compact, setCompact] = useState(false);
  const [requested, setRequested] = useState(0);
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set());
  const progress = useMotionValue(0);
  const [firstAdded, setFirstAdded] = useState(false);
  const firstTap = useTransform(progress, (value) => value >= 0.42);
  useMotionValueEvent(firstTap, "change", setFirstAdded);
  const next = (index + 1) % posSteps.length;
  const step = posSteps[index];
  const autoPlay = inView && !hidden && !paused && !reducedMotion;
  const running = autoPlay && index === requested && loaded.has(index) && loaded.has(next);

  useLayoutEffect(() => {
    const element = ref.current!;
    const resize = () => setCompact(element.clientWidth < 470);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useLayoutEffect(() => {
    if (index !== requested && loaded.has(requested)) {
      progress.set(0);
      setIndex(requested);
    }
  }, [index, loaded, requested, progress]);

  useEffect(() => {
    if (!running) return;
    const animation = animate(progress, 1, {
      duration: step.duration * (1 - progress.get()),
      ease: "linear",
      onComplete: () => setRequested(next),
    });
    return () => animation.stop();
  }, [next, progress, running, step.duration]);

  function selectStep(value: number) {
    setRequested((value + posSteps.length) % posSteps.length);
  }

  return {
    ref, index, step, progress, compact, paused, reducedMotion, selectStep, firstAdded,
    shouldLoad: (i: number) => i === requested || loaded.has(i) || (autoPlay && i === next),
    toggle: () => setPaused((value) => !value),
    markLoaded: (i: number) => setLoaded((previous) => new Set(previous).add(i)),
  };
}
