import clsx, { type ClassValue } from 'clsx'
import { format, parseISO } from 'date-fns'
import word from 'reading-time'
import { twMerge } from 'tailwind-merge'

/**
 * Merge classes with tailwind-merge with clsx full feature
 */
export function cn(...args: ClassValue[]) {
  return twMerge(clsx(args))
}

export function formatDate(args?: string) {
  return format(parseISO(args ?? ''), 'LLLL d, yyyy')
}

export function readingTime(content: string) {
  return word(content).text
}

export function wordCounter(content: string) {
  return word(content).words
}
