'use client'

import { motion, type MotionValue, useMotionTemplate } from 'framer-motion'

export type RadialCursorProps = {
  position: {
    x: MotionValue<number>
    y: MotionValue<number>
  }
}

export const RadialCursor: React.FC<RadialCursorProps> = ({ position: { x, y } }) => {
  const maskImage = useMotionTemplate`radial-gradient(600px at ${x}px ${y}px, rgba(29, 78, 216, 0.15), transparent 80%)`

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-30 transition duration-300 lg:absolute"
      style={{ background: maskImage }}
    />
  )
}
