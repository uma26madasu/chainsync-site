import { useEffect, useRef, useState } from "react";
export default function useIncidentSequence(initial = 0) {
  const [step, setStep] = useState(initial);
  const [playing, setIsPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (media.matches) setIsPlaying(false);
    };
    const hide = () => {
      if (document.hidden) setIsPlaying(false);
    };
    stop();
    media.addEventListener("change", stop);
    document.addEventListener("visibilitychange", hide);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting)
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", hide);
    };
  }, []);
  useEffect(() => {
    if (!playing || !visible) return;
    if (step >= 6) {
      setIsPlaying(false);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep(s => Math.min(6, s + 1)), 4000);
    return () => clearTimeout(timer);
  }, [step, playing, visible]);
  return { step, setStep, playing, setIsPlaying, ref };
}
