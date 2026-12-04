import {
  Briefcase,
  Clock,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
  Target,
} from 'lucide-react'
import {
  contact,
  mailtoLink,
  principles,
  type PrincipleIcon,
} from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const principleIcons: Record<PrincipleIcon, typeof Target> = {
  target: Target,
  layers: Layers,
  sparkles: Sparkles,
}

const facts = [
  {
    icon: MapPin,
    label: 'Ubicación',
    value: 'San Rafael, Mendoza, Argentina',
  },
  {
    icon: GraduationCap,
    label: 'Formación',
    value: 'Certified Tech Developer · Digital House',
  },
  {
    icon: Briefcase,
    label: 'Experiencia',
    value: '+4 años como desarrollador',
  },
  {
    icon: Clock,
    label: 'Modalidad',
    value: 'Remoto · Híbrido · Presencial (Mendoza)',
  },
  {
    icon: Target,
    label: 'Foco',
    value: 'Full Stack · Backend · Frontend',
  },
]

export function About() {
  return (
    <section className="section" id="sobre-mi" aria-labelledby="sobre-mi-title" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <SectionHeading
            id="sobre-mi-title"
            index="01"
            eyebrow="Sobre mí"
            title="De la ferretería al código en producción."
            description="No empecé en una oficina: empecé atendiendo un negocio y entendiendo qué necesita de verdad el software."
          />
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__text">
            <p>
              Soy desarrollador Full Stack certificado por{' '}
              <strong>Digital House</strong> (Professional Developer, 1.568
              horas) y llevo más de cuatro años construyendo aplicaciones web
              para negocios reales.
            </p>
            <p>
              Trabajo en todo el ciclo de un producto: interfaces con{' '}
              <strong>React y Next.js</strong>, APIs con{' '}
              <strong>Python/FastAPI y Java/Spring Boot</strong>, bases de datos
              SQL y NoSQL, despliegue con Docker y automatización con IA. Me
              gusta entender el negocio antes de escribir la primera línea de
              código.
            </p>
            <p>
              Antes de dedicarme al desarrollo gestioné durante más de ocho años
              mi propio comercio y trabajé cinco años en minería bajo régimen
              21x7. Esa experiencia me dio autonomía, responsabilidad y
              capacidad de resolver problemas bajo presión.
            </p>
            <p>
              Hoy busco mi próxima oportunidad como{' '}
              <strong>Desarrollador Full Stack, Backend Java o Frontend
              React</strong>, y sigo tomando proyectos freelance. Modalidad
              remota, híbrida o presencial en Mendoza.
            </p>
          </Reveal>

          <Reveal className="about__facts" delay={100}>
            {facts.map((fact) => (
              <div className="fact-row" key={fact.label}>
                <span className="fact-row__icon">
                  <fact.icon size={17} />
                </span>
                <span>
                  <span className="fact-row__label">{fact.label}</span>
                  <span className="fact-row__value">{fact.value}</span>
                </span>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="about__cards">
          {principles.map((principle, index) => {
            const Icon = principleIcons[principle.icon]
            return (
              <Reveal key={principle.title} delay={index * 80}>
                <article className="principle-card">
                  <span className="principle-card__icon">
                    <Icon size={19} />
                  </span>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={120}>
          <p className="about__note">
            Contacto directo:{' '}
            <a href={mailtoLink()}>{contact.email}</a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
