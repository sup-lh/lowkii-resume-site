import { Fragment } from 'react'

interface RichTextProps {
  text: string
  className?: string
}

/**
 * Renders **bold** and `inline code` syntax from resumeData.ts cleanly.
 */
export function RichText({ text, className }: RichTextProps) {
  const renderCode = (segment: string) => {
    const codeParts = segment.split(/(`[^`]+`)/g)
    return codeParts.map((cp, cIdx) => {
      if (cp.startsWith('`') && cp.endsWith('`')) {
        return (
          <code
            key={cIdx}
            className="font-mono-tech text-[0.9em] px-1.5 py-0.5 rounded bg-[#F5F5F4] text-[#141414] font-normal"
          >
            {cp.slice(1, -1)}
          </code>
        )
      }
      return <Fragment key={cIdx}>{cp}</Fragment>
    })
  }

  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-semibold text-[#141414]">
              {renderCode(part.slice(2, -2))}
            </strong>
          )
        }
        return <Fragment key={idx}>{renderCode(part)}</Fragment>
      })}
    </span>
  )
}
