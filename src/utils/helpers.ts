import clsx, { type ClassValue } from 'clsx'
import { format, parseISO } from 'date-fns'
// import { Feed } from 'feed'
// import { mkdir, writeFile } from 'fs/promises'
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

export function wait(ms: number) {
  return new Promise(resolve => {
    setTimeout(resolve, ms)
  })
}

// export async function generateRssFeed({ author, blog, articles, siteUrl, outputPath }) {
//   try {
//     const feed = new Feed({
//       feedLinks: {
//         rss2: `${blog.url}/rss/feed.xml`,
//         json: `${blog.url}/rss/feed.json`
//       },
//       author,
//       id: blog.id,
//       link: blog.link,
//       title: blog.title,
//       language: blog.language,
//       description: blog.description,
//       image: `${blog.url}/favicon/favicon-32x32.png`,
//       favicon: `${blog.url}/favicon.ico`,
//       copyright: `All rights reserved ${new Date().getFullYear()}`
//     })

//     for (const article of articles) {
//       const url = `${siteUrl}/blog/${article.slug}`

//       feed.addItem({
//         id: url,
//         link: url,
//         title: article.title,
//         description: article.description,
//         // content: html, // Uncomment this when you have HTML content
//         author: [author],
//         contributor: [author],
//         category: [],
//         date: new Date(article.date)
//       })
//     }

//     await mkdir(outputPath, { recursive: true })

//     await Promise.all([
//       writeFile(`${outputPath}/feed.xml`, feed.rss2(), 'utf8'),
//       writeFile(`${outputPath}/feed.json`, feed.json1(), 'utf8')
//     ])

//     console.log('RSS feed generated successfully.')
//   } catch (error) {
//     console.error('Error generating RSS feed:', error)
//   }
// }
