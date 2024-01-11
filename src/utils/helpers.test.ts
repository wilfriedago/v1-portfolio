import { describe, it } from 'vitest';

import { cn, formatDate, readingTime, wordCounter } from './helpers';

describe.concurrent('helpers', () => {
  it('should handle multiple class values correctly', async ({ expect }) => {
    const mergedClasses = cn('class1', 'class2', 'class3', 'class4');
    expect(mergedClasses).toBe('class1 class2 class3 class4');
  });

  it('should handle class values with hyphens', async ({ expect }) => {
    const mergedClasses = cn('class-with-hyphen', 'another-class-with-hyphen');
    expect(mergedClasses).toBe('class-with-hyphen another-class-with-hyphen');
  });

  it('should handle class values with underscores', async ({ expect }) => {
    const mergedClasses = cn('class_with_underscore', 'another_class_with_underscore');
    expect(mergedClasses).toBe('class_with_underscore another_class_with_underscore');
  });

  it('should handle class values with numbers', async ({ expect }) => {
    const mergedClasses = cn('class123', 'another123class');
    expect(mergedClasses).toBe('class123 another123class');
  });

  it('should handle boolean values in class objects', async ({ expect }) => {
    const mergedClasses = cn('class1', 'class2', { class3: true, class4: false });
    expect(mergedClasses).toBe('class1 class2 class3');
  });

  it('should handle null and undefined class values', async ({ expect }) => {
    const mergedClasses = cn('class1', null, 'class2', undefined, 'class3');
    expect(mergedClasses).toBe('class1 class2 class3');
  });

  it('should format a date in "Month day, year" format', async ({ expect }) => {
    const formattedDate = formatDate('2023-09-12');
    expect(formattedDate).toBe('September 12, 2023');
  });

  it('should correctly calculate reading time for a given content', async ({ expect }) => {
    const content = 'This is a sample text for testing reading time calculation.';
    const readingTimeString = readingTime(content);
    expect(readingTimeString).toBe('1 min read');
  });

  it('should correctly count words in a given content', async ({ expect }) => {
    const content = 'This is a sample text for testing word counting.';
    const wordCount = wordCounter(content);
    expect(wordCount).toBe(9);
  });
});
