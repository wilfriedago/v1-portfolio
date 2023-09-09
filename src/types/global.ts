import type { LucideIcon } from 'lucide-react'

/**
 * Include `null` as a possible type for a given type.
 */
export type Nullable<T> = T | null

export type SocialLink = {
  id: string
  label: string
  icon: LucideIcon
  href: string
}

export type NavLink = {
  id: string
  href: string
  label: string
}
