'use client'

import { motion, type MotionValue } from 'framer-motion'

export type RadialCursorProps = {
  position: {
    x: MotionValue<number>
    y: MotionValue<number>
  }
}

export const RadialCursor: React.FC<RadialCursorProps> = ({ position: { x, y } }) => {
  return (
    <motion.div
      className="fixed h-4 w-4 bg-red-500"
      style={{ x, y }}
      animate={{ WebkitMaskPosition: `${x}px ${y}px` }}
      transition={{ type: 'tween', ease: 'backOut', duration: 0.5 }}
    />
  )
}
