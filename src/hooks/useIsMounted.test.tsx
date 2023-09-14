import { renderHook } from '@testing-library/react'
import { describe, it } from 'vitest'

import { useIsMounted } from './useIsMounted' // Replace with the actual filename of your hook

// TODO: Reintroduce those tests
describe.skip('useIsMounted', () => {
  it('should return false initially', async ({ expect }) => {
    const { result } = renderHook(() => useIsMounted())
    expect(result.current()).toBe(false)
  })

  it('should return true after component mount', async ({ expect }) => {
    const { result, unmount } = renderHook(() => useIsMounted())

    // Assert that it's initially false
    expect(result.current()).toBe(false)

    // Unmount the component
    unmount()

    // Assert that it's true after the component mounts
    expect(result.current()).toBe(true)
  })
})
