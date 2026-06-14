import { useState, useEffect, useRef } from 'react';

/**
 * Returns { ref, visible } — attach ref to an element and it becomes
 * visible (true) once it enters the viewport, with an optional stagger delay.
 */
const useRevealOnScroll = ({ threshold = 0.1, delay = 0 } = {}) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, delay]);

  return { ref, visible };
};

export default useRevealOnScroll;
