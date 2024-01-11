'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import React, { useEffect } from 'react';

export const Cursor: React.FC = () => {
  const cursorSize = 15;

  const mouse = { x: useMotionValue(0), y: useMotionValue(0) };

  const smoothOptions = { damping: 20, stiffness: 300, mass: 0.5 };

  const smoothMouse = {
    x: useSpring(mouse.x, smoothOptions),
    y: useSpring(mouse.y, smoothOptions)
  };

  useEffect(() => {
    const manageMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouse.x.set(clientX - cursorSize / 2);
      mouse.y.set(clientY - cursorSize / 2);
    };

    window.addEventListener('mousemove', manageMouseMove);

    return () => window.removeEventListener('mousemove', manageMouseMove);
  }, [mouse.x, mouse.y]);

  return (
    <div className="pointer-events-none lg:absolute">
      <motion.div
        style={{ left: smoothMouse.x, top: smoothMouse.y }}
        className="fixed -z-10 h-3 w-3 rounded-full bg-slate-900 dark:bg-slate-200"
      />
    </div>
  );
};
