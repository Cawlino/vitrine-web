import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useNavigation } from '../context/NavigationContext.jsx';

export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const { currentPath } = useNavigation();

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (!window.matchMedia('(any-hover: hover)').matches) return undefined;

    const cursor = cursorRef.current;
    if (!cursor) return undefined;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 1 });

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power2.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power2.out' });

    const onMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const isInteractive = (target) => Boolean(target?.closest?.('a, button, [data-cursor="hover"]'));

    const onPointerOver = (e) => {
      if (isInteractive(e.target)) {
        gsap.to(cursor, { scale: 2, duration: 0.25, ease: 'power2.out' });
      }
    };

    const onPointerOut = (e) => {
      if (isInteractive(e.target) && !isInteractive(e.relatedTarget)) {
        gsap.to(cursor, { scale: 1, duration: 0.25, ease: 'power2.out' });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('pointerover', onPointerOver);
    document.addEventListener('pointerout', onPointerOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || typeof window === 'undefined') return;
    gsap.to(cursor, { scale: 1, duration: 0.2, ease: 'power2.out' });
  }, [currentPath]);

  return <div ref={cursorRef} className="custom-cursor hidden md:block"></div>;
};
