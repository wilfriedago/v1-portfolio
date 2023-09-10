import clsx, { type ClassValue } from 'clsx'
import { format, parseISO } from 'date-fns'
import word from 'reading-time'
import { twMerge } from 'tailwind-merge'

/**
 * Merge classes with tailwind-merge with clsx full feature
 * @param inputs
 * @returns
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(args: string | undefined) {
  return format(parseISO(args ?? ''), 'LLLL d, yyyy')
}

export function readingTime(content: string) {
  return word(content).text
}

export function wordCounter(content: string) {
  return word(content).words
}

export function generateHash(object: Object) {
  return object.toString // HACK: This is not a good way to handle this
}
