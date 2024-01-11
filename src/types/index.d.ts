/**
 * Include `null` as a possible type for a given type.
 */
export type Nullable<T> = T | null

export type Prettify<T> = {
  [K in keyof T]: T[K]
} & {}
