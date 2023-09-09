import { useState } from 'react'

export interface UseCopyToClipboardPropsProps {
  timeout?: number
}

export const useCopyToClipboardProps = ({ timeout = 2000 }: UseCopyToClipboardPropsProps) => {
  const [isCopied, setIsCopied] = useState(false)

  const copy = (text: string) => {
    if (typeof window !== 'undefined' || !navigator.clipboard?.writeText) return

    if (!text) return

    navigator.clipboard.writeText(text).then(() => {
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), timeout)
    })
  }

  return { isCopied, copy }
}
