import {
  Cloud,
  Database,
  LayoutTemplate,
  Server,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { skillGroups, type SkillIcon } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const skillIcons: Record<SkillIcon, LucideIcon> = {
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  sparkles: Sparkles,
  cloud: Cloud,
  shield: ShieldCheck,
}

export function Skills() {
  return (
    <section
      className="section"
      id="habilidades"
      aria-labelledby="habilidades-title"
      tabIndex={-1}
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            id="habilidades-title"
            index="03"
            eyebrow="Habilidades"
            title="Tecnologías con las que construyo."
            description="Un stack que cubre el ciclo completo: interfaz, API, datos, infraestructura y automatización."
          />
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = skillIcons[group.icon]
            return (
              <Reveal key={group.title} delay={index * 60}>
                <article className="skill-card">
                  <div className="skill-card__head">
                    <span className="skill-card__icon">
                      <Icon size={19} />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="chips chips--sm">
                    {group.items.map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={100}>
          <p className="skill-note">
            También trabajo con UX/UI, Design Thinking y Figma para pensar la
            experiencia antes de programarla.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
