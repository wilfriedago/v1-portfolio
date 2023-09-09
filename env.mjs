import { createEnv } from '@t3-oss/env-nextjs'
import { z } from 'zod'

// Don't add NODE_ENV into T3 Env, it changes the tree-shaking behavior
// eslint-disable-next-line import/prefer-default-export
export const env = createEnv({
  server: {
    ANALYZE: z
      .enum(['true', 'false'])
      .optional()
      .transform(val => val === 'true')
  },
  client: {
    NEXT_PUBLIC_CLIENT_ENV: z.string().optional()
  },
  runtimeEnv: {
    ANALYZE: process.env.ANALYZE
  }
})
