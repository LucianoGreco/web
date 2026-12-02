import {
  ArrowUpRight,
  Bot,
  Boxes,
  Check,
  Clock,
  Coffee,
  Globe,
  Layers,
  Store,
  type LucideIcon,
} from 'lucide-react'
import {
  projects,
  type Project,
  type ProjectVisual,
} from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const visualIcons: Record<ProjectVisual, LucideIcon> = {
  lucia: Bot,
  ferreluc: Store,
  kos: Boxes,
  megamadera: Layers,
  cafeteria: Coffee,
}

function ProjectVisualPanel({ project }: { project: Project }) {
  const Icon = visualIcons[project.visual]

  return (
    <div className={`project-visual project-visual--${project.visual}`}>
      <span className="project-visual__grid" />
      <span className="project-visual__orb" />
      <div className="project-visual__browser">
        <div className="project-visual__bar">
          <span className="project-visual__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="project-visual__url">
            {project.domain ?? 'proyecto.local'}
          </span>
        </div>
        <div className="project-visual__body">
          <span className="project-visual__icon">
            <Icon size={30} strokeWidth={1.6} />
          </span>
          <strong>{project.name}</strong>
          <span>{project.category}</span>
        </div>
      </div>
      {project.stack.slice(0, 3).map((tag, index) => (
        <span className={`float-tag float-tag--${index + 1}`} key={tag}>
          {tag}
        </span>
      ))}
    </div>
  )
}

function Spotlight({ project }: { project: Project }) {
  return (
    <article className={`spotlight${project.flip ? ' spotlight--flip' : ''}`}>
      <div className="spotlight__content">
        <div className="spotlight__meta">
          <span className="tag">{project.category}</span>
          {project.status ? (
            <span
              className={`status${project.status === 'En producción' ? ' status--live' : ''}`}
            >
              <span className="status-dot" />
              {project.status}
            </span>
          ) : null}
        </div>
        <h3>{project.name}</h3>
        <p className="spotlight__desc">{project.description}</p>
        <ul className="feature-list">
          {project.highlights.map((highlight) => (
            <li key={highlight}>
              <Check size={16} />
              {highlight}
            </li>
          ))}
        </ul>
        {project.metrics ? (
          <div className="metrics">
            {project.metrics.map((metric) => (
              <div className="metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        ) : null}
        <div className="chips">
          {project.stack.map((tech) => (
            <span className="chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>
        {project.links.length > 0 ? (
          <div className="spotlight__links">
            {project.links.map((link) => (
              <a
                className="link-arrow"
                href={link.href}
                key={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.kind === 'live' ? <Globe size={15} /> : null}
                {link.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        ) : null}
      </div>
      <ProjectVisualPanel project={project} />
    </article>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = visualIcons[project.visual]

  return (
    <article className="project-card">
      <div
        className={`project-card__visual project-visual--${project.visual}`}
      >
        <span className="project-visual__grid" />
        <span className="project-card__icon">
          <Icon size={24} strokeWidth={1.7} />
        </span>
        {project.status ? (
          <span className="project-card__status">{project.status}</span>
        ) : null}
      </div>
      <div className="project-card__body">
        <p className="project-card__category">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="chips chips--sm">
          {project.stack.map((tech) => (
            <span className="chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>
        <div className="project-card__footer">
          {project.links.length > 0 ? (
            project.links.map((link) => (
              <a
                className="link-arrow"
                href={link.href}
                key={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
                <ArrowUpRight size={14} />
              </a>
            ))
          ) : (
            <span className="project-card__soon">
              <Clock size={14} />
              Próximamente
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const featured = projects.filter((project) => project.featured)
  const others = projects.filter((project) => !project.featured)

  return (
    <section className="section" id="proyectos">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Proyectos"
            title="Productos reales, no demos."
            description="Estos son los proyectos que diseñé, desarrollé y mantengo. Dos están en producción y los otros están en camino."
          />
        </Reveal>

        {featured.map((project, index) => (
          <Reveal key={project.id} delay={index * 90}>
            <Spotlight project={project} />
          </Reveal>
        ))}

        <div className="projects-grid">
          {others.map((project, index) => (
            <Reveal key={project.id} delay={index * 80}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
