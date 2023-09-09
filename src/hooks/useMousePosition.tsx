import { useMotionValue } from 'framer-motion'
import { type MouseEventHandler } from 'react'

export const useMousePosition = () => {
  const mousePosition = {
    x: useMotionValue(0),
    y: useMotionValue(0)
  }

  const handleMouseMove: MouseEventHandler = event => {
    mousePosition.x.set(event.clientX - (window.innerWidth / 2) * 0.25)
    mousePosition.y.set(event.clientY - (window.innerHeight / 2) * 0.3)
  }

  return { mousePosition, handleMouseMove }
}
