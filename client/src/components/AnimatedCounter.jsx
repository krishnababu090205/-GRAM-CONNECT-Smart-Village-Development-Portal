import { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({ target = 0, suffix = '', duration = 900 }) {
  const numericTarget = Number(target) || 0;
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const animatedOnce = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const runAnimation = () => {
      if (animatedOnce.current) {
        setValue(numericTarget);
        return;
      }
      animatedOnce.current = true;
      const start = performance.now();
      const step = (now) => {
        const elapsed = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        setValue(Math.round(eased * numericTarget));
        if (elapsed < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [numericTarget, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
