import type { ReactNode } from 'react'

type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: ReactNode
  description?: string
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="section-head">
      <p className="section-eyebrow">
        <span>{index}</span>
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {description ? <p className="section-desc">{description}</p> : null}
    </div>
  )
}
