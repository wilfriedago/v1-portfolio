import clsx, { type ClassValue } from 'clsx'
import { format, parseISO } from 'date-fns'
import word from 'reading-time'
import { twMerge } from 'tailwind-merge'

/**
 * Merge classes with tailwind-merge with clsx full feature.
 *
 * @param {...ClassValue} args - Class names or objects to merge.
 * @returns {string} - Merged class names as a string.
 */
export function cn(...args: ClassValue[]): string {
  return twMerge(clsx(args))
}

/**
 * Format a date string to a human-readable format.
 *
 * @param {string} args - The date string to format.
 * @returns {string} - Formatted date in "Month day, year" format.
 */
export function formatDate(args: string): string {
  return format(parseISO(args), 'LLLL d, yyyy')
}

/**
 * Calculate and return the estimated reading time for a given content.
 *
 * @param {string} content - The content for which to calculate the reading time.
 * @returns {string} - Estimated reading time as a string.
 */
export function readingTime(content: string): string {
  return word(content).text
}

/**
 * Count and return the number of words in a given content.
 *
 * @param {string} content - The content in which to count words.
 * @returns {number} - Number of words in the content.
 */
export function wordCounter(content: string): number {
  return word(content).words
}
