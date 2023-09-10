import { useMotionValue } from 'framer-motion'
import { type MouseEventHandler } from 'react'

export const useMousePosition = () => {
  const mousePosition = {
    x: useMotionValue(0),
    y: useMotionValue(0)
  }

  const handleMouseMove: MouseEventHandler = event => {
    mousePosition.x.set(event.clientX)
    mousePosition.y.set(event.clientY)
  }

  return { mousePosition, handleMouseMove }
}
