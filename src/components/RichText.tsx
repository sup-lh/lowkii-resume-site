import { Fragment } from 'react'

interface RichTextProps {
  text: string
  className?: string
}

/**
 * Renders **bold** and `inline code` syntax from resumeData.ts cleanly.
 */
export function RichText({ text, className }: RichTextProps) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-semibold text-[#141414]">
              {part.slice(2, -2)}
            </strong>
          )
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={idx}
              className="font-mono-tech text-[0.9em] px-1.5 py-0.5 rounded bg-[#F5F5F4] text-[#141414]"
            >
              {part.slice(1, -1)}
            </code>
          )
        }
        return <Fragment key={idx}>{part}</Fragment>
      })}
    </span>
  )
}
