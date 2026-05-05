import React from 'react';
import { useMotionValue, useSpring, motion } from 'framer-motion';

export function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 180, damping: 30, mass: 0.25 });
  const sy = useSpring(y, { stiffness: 180, damping: 30, mass: 0.25 });

  React.useEffect(() => {
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX - 180);
      y.set(e.clientY - 180);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove as any);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,174,239,0.22),rgba(123,31,162,0.12),rgba(0,0,0,0)_70%)] blur-2xl sm:block"
    />
  );
}

