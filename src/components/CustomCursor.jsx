import React, { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

const TRAIL_LENGTH = 8;

const CustomCursor = () => {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const trailRefs = useRef([]);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const trailPositions = useRef(Array(TRAIL_LENGTH).fill({ x: 0, y: 0 }));
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const rafRef = useRef(null);

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = 'none';

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseOver = (e) => {
      const tag = e.target.tagName.toLowerCase();
      const isInteractive = ['a', 'button', 'input', 'textarea', 'select'].includes(tag) ||
        e.target.closest('a, button, [role="button"]');
      setHovering(!!isInteractive);
    };

    const onMouseDown = () => setClicking(true);
    const onMouseUp   = () => setClicking(false);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup',   onMouseUp);

    const animate = () => {
      // Dot follows instantly
      if (dotRef.current) {
        dotRef.current.style.left = pos.current.x + 'px';
        dotRef.current.style.top  = pos.current.y + 'px';
      }

      // Ring lerps behind
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ringPos.current.x + 'px';
        ringRef.current.style.top  = ringPos.current.y + 'px';
      }

      // Trail
      trailPositions.current = [
        { ...pos.current },
        ...trailPositions.current.slice(0, TRAIL_LENGTH - 1),
      ];
      trailRefs.current.forEach((el, i) => {
        if (!el) return;
        const p = trailPositions.current[i];
        el.style.left    = p.x + 'px';
        el.style.top     = p.y + 'px';
        el.style.opacity = String((1 - i / TRAIL_LENGTH) * 0.35);
        const size = 4 - (i / TRAIL_LENGTH) * 3;
        el.style.width  = size + 'px';
        el.style.height = size + 'px';
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.body.style.cursor = '';
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup',   onMouseUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Only render on non-touch devices
  if (window.matchMedia('(hover: none)').matches) return null;

  return (
    <>
      <div ref={dotRef}  className={`cursor-dot  ${hovering ? 'hovering' : ''} ${clicking ? 'clicking' : ''}`} />
      <div ref={ringRef} className={`cursor-ring ${hovering ? 'hovering' : ''} ${clicking ? 'clicking' : ''}`} />
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div key={i} ref={el => trailRefs.current[i] = el} className="cursor-trail" />
      ))}
    </>
  );
};

export default CustomCursor;
