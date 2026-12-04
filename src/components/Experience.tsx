import { Briefcase } from 'lucide-react'
import { experience } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section
      className="section"
      id="experiencia"
      aria-labelledby="experiencia-title"
      tabIndex={-1}
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            id="experiencia-title"
            index="04"
            eyebrow="Experiencia"
            title="Donde aprendí a resolver."
            description="Desarrollo web, gestión comercial y trabajo en campo. Contextos distintos, la misma obsesión por resolver."
          />
        </Reveal>

        <div className="timeline">
          {experience.map((item, index) => (
            <Reveal key={item.role} delay={index * 80}>
              <article className="timeline-item">
                <p className="timeline-item__period">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="timeline-item__company">
                  <Briefcase size={14} />
                  {item.company}
                </p>
                <p className="timeline-item__summary">{item.summary}</p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="chips chips--sm">
                  {item.tags.map((tag) => (
                    <span className="chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
