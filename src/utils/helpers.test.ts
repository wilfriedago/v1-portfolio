import { cn } from './helpers'

describe('cn function', () => {
  it('should merge class names correctly', () => {
    const mergedClasses = cn('class1', 'class2', { class3: true, class4: false })
    expect(mergedClasses).toBe('class1 class2 class3')
  })

  it('should handle empty input', () => {
    const mergedClasses = cn()
    expect(mergedClasses).toBe('')
  })

  // Add more test cases as needed
})
