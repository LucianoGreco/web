import { useState } from 'react'
import {
  ArrowUpRight,
  Bot,
  Boxes,
  Building2,
  Check,
  Clock,
  Coffee,
  Globe,
  Layers,
  Lock,
  Scissors,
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
  barberia: Scissors,
  inmobiliaria: Building2,
  cafeteria: Coffee,
}

function ProjectVisualPanel({ project }: { project: Project }) {
  const Icon = visualIcons[project.visual]
  const [previewFailed, setPreviewFailed] = useState(false)
  const primaryLink = project.links[0]
  const showPreview = Boolean(project.preview && !previewFailed)

  const browser = (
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
      <div
        className={`project-visual__body${showPreview ? ' project-visual__body--shot' : ''}`}
      >
        {showPreview ? (
          <img
            className="project-visual__shot"
            src={project.preview}
            alt={`Vista previa de ${project.name}`}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            onError={() => setPreviewFailed(true)}
          />
        ) : (
          <>
            <span className="project-visual__icon">
              <Icon size={30} strokeWidth={1.6} />
            </span>
            <strong>{project.name}</strong>
            <span>{project.category}</span>
          </>
        )}
      </div>
    </div>
  )

  return (
    <div className={`project-visual project-visual--${project.visual}`}>
      <span className="project-visual__grid" />
      <span className="project-visual__orb" />
      {primaryLink ? (
        <a
          className="project-visual__link"
          href={primaryLink.href}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          title={primaryLink.label}
        >
          {browser}
        </a>
      ) : (
        browser
      )}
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
              className={`status${project.statusTone ? ` status--${project.statusTone}` : ''}`}
            >
              <span className="status-dot" aria-hidden="true" />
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
                aria-label={`${link.label} (abre en una pestaña nueva)`}
              >
                {link.kind === 'live' ? <Globe size={15} /> : null}
                {link.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        ) : null}
        {project.note ? (
          <p className="spotlight__note">
            <Lock size={14} aria-hidden="true" />
            <span>
              {project.note}
              {project.noteCta ? (
                <>
                  {' '}
                  <a className="spotlight__note-link" href={project.noteCta.href}>
                    {project.noteCta.label}
                  </a>
                </>
              ) : null}
            </span>
          </p>
        ) : null}
      </div>
      <ProjectVisualPanel project={project} />
    </article>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = visualIcons[project.visual]
  const [previewFailed, setPreviewFailed] = useState(false)
  const singleLink = project.links.length === 1 ? project.links[0] : null
  const showPreview = Boolean(project.preview && !previewFailed)

  return (
    <article
      className={`project-card${singleLink ? ' project-card--linked' : ''}`}
    >
      <div
        className={`project-card__visual project-visual--${project.visual}${
          showPreview ? ' project-card__visual--preview' : ''
        }`}
      >
        <span className="project-visual__grid" />
        {showPreview ? (
          <img
            className="project-card__preview"
            src={project.preview}
            alt={`Vista previa de ${project.name}`}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
            onError={() => setPreviewFailed(true)}
          />
        ) : null}
        <span className="project-card__icon">
          <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
        </span>
        {project.status ? (
          <span
            className={`project-card__status${
              project.statusTone
                ? ` project-card__status--${project.statusTone}`
                : ''
            }`}
          >
            {project.status}
          </span>
        ) : null}
      </div>
      <div className="project-card__body">
        <p className="project-card__category">{project.category}</p>
        <h3>
          {singleLink ? (
            <a
              className="project-card__link"
              href={singleLink.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} — ${singleLink.label} (abre en una pestaña nueva)`}
            >
              {project.name}
            </a>
          ) : (
            project.name
          )}
        </h3>
        <p>{project.description}</p>
        <div className="chips chips--sm">
          {project.stack.map((tech) => (
            <span className="chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>
        <div className="project-card__footer">
          {singleLink ? (
            <span className="link-arrow link-arrow--static" aria-hidden="true">
              {singleLink.label}
              <ArrowUpRight size={14} />
            </span>
          ) : project.links.length > 0 ? (
            project.links.map((link) => (
              <a
                className="link-arrow"
                href={link.href}
                key={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${link.label} (abre en una pestaña nueva)`}
              >
                {link.label}
                <ArrowUpRight size={14} />
              </a>
            ))
          ) : (
            <span className="project-card__soon">
              <Clock size={14} aria-hidden="true" />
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
    <section className="section" id="proyectos" aria-labelledby="proyectos-title" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <SectionHeading
            id="proyectos-title"
            index="02"
            eyebrow="Proyectos"
            title="Productos reales, no demos."
            description="Estos son los proyectos que diseñé, desarrollé y mantengo. La mayoría ya está online; LucIA se abre solo con autorización."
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
