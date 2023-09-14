import { useCallback, useEffect, useRef } from 'react'

/**
 * A React hook that returns a function to check if the component is mounted.
 * Useful for avoiding state updates on unmounted components.
 *
 * @returns {function(): boolean} - A function that returns `true` if the component is mounted and `false` otherwise.
 *
 * @see {@link https://usehooks-ts.com/react-hook/use-is-mounted} for usage instructions and examples.
 */
export function useIsMounted(): () => boolean {
  const isMounted = useRef(false)

  useEffect(() => {
    isMounted.current = true

    return () => {
      isMounted.current = false
    }
  }, [])

  return useCallback(() => isMounted.current, [])
}
