import { useState } from 'react';

/**
 * Returns touch event handlers that call onSwipeLeft / onSwipeRight
 * when the user swipes more than `minDistance` pixels.
 */
const useSwipe = ({ onSwipeLeft, onSwipeRight, minDistance = 50 } = {}) => {
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minDistance && onSwipeLeft) onSwipeLeft();
    else if (distance < -minDistance && onSwipeRight) onSwipeRight();
  };

  return { onTouchStart, onTouchMove, onTouchEnd };
};

export default useSwipe;
