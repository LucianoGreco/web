import {
  ArrowRight,
  CheckCircle2,
  Download,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { contact, heroStats, portrait } from '../data/content'
import { GithubIcon, LinkedinIcon } from './BrandIcon'

type CodeToken = {
  text: string
  className?: string
}

const codeLines: CodeToken[][] = [
  [
    { text: 'const ', className: 'tok-key' },
    { text: 'perfil', className: 'tok-var' },
    { text: ' = {', className: 'tok-punct' },
  ],
  [
    { text: '  nombre', className: 'tok-prop' },
    { text: ': ', className: 'tok-punct' },
    { text: "'Luciano Greco'", className: 'tok-string' },
    { text: ',', className: 'tok-punct' },
  ],
  [
    { text: '  rol', className: 'tok-prop' },
    { text: ': ', className: 'tok-punct' },
    { text: "'Full Stack Developer'", className: 'tok-string' },
    { text: ',', className: 'tok-punct' },
  ],
  [
    { text: '  base', className: 'tok-prop' },
    { text: ': ', className: 'tok-punct' },
    { text: "'San Rafael, Mendoza'", className: 'tok-string' },
    { text: ',', className: 'tok-punct' },
  ],
  [
    { text: '  stack', className: 'tok-prop' },
    { text: ': [', className: 'tok-punct' },
    { text: "'React'", className: 'tok-string' },
    { text: ', ', className: 'tok-punct' },
    { text: "'Next.js'", className: 'tok-string' },
    { text: ', ', className: 'tok-punct' },
    { text: "'Python'", className: 'tok-string' },
    { text: ', ', className: 'tok-punct' },
    { text: "'FastAPI'", className: 'tok-string' },
    { text: '],', className: 'tok-punct' },
  ],
  [
    { text: '  enProduccion', className: 'tok-prop' },
    { text: ': [', className: 'tok-punct' },
    { text: "'ferreluc.ar'", className: 'tok-string' },
    { text: ', ', className: 'tok-punct' },
    { text: "'lucia.ferreluc.ar'", className: 'tok-string' },
    { text: '],', className: 'tok-punct' },
  ],
  [
    { text: '  disponible', className: 'tok-prop' },
    { text: ': ', className: 'tok-punct' },
    { text: 'true', className: 'tok-bool' },
    { text: ',', className: 'tok-punct' },
  ],
  [{ text: '};', className: 'tok-punct' }],
  [{ text: '', className: undefined }],
  [
    {
      text: '// Abierto a roles Full Stack, Backend y Frontend',
      className: 'tok-comment',
    },
  ],
]

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="inicio-title" tabIndex={-1}>
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <p className="hero__badge">
              <span className="status-dot" aria-hidden="true" />
              {contact.availability}
            </p>
            <h1 id="inicio-title">
              <span className="hero__line">
                <span className="gradient-text">Construyo software</span>
              </span>
              <span className="hero__line">que funciona</span>
              <span className="hero__line">en producción.</span>
            </h1>
            <p className="hero__lead">
              Soy <strong>Luciano Greco</strong>, desarrollador Full Stack con
              más de 4 años creando aplicaciones web de punta a punta. Combino{' '}
              <strong>React, Next.js, Python y Java</strong> con automatización
              e IA para resolver problemas reales de negocio.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#proyectos">
                Ver proyectos
                <ArrowRight size={18} />
              </a>
              <a className="btn btn--ghost" href={contact.cv} download>
                Descargar CV
                <Download size={17} />
              </a>
            </div>
            <div className="hero__meta">
              <span>
                <MapPin size={15} />
                San Rafael, Mendoza
              </span>
              <a href={contact.github} target="_blank" rel="noreferrer">
                <GithubIcon size={16} />
                GitHub
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                <LinkedinIcon size={16} />
                LinkedIn
              </a>
            </div>
            <ul className="hero__stack" aria-label="Tecnologías principales">
              {[
                'React',
                'Next.js',
                'TypeScript',
                'Python',
                'FastAPI',
                'Java',
                'Spring Boot',
                'SQL',
              ].map((tech) => (
                <li className="chip" key={tech}>
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__visual">
            <figure className="hero__portrait">
              <img
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
              />
            </figure>
            <div className="code-card" aria-hidden="true">
              <div className="code-card__bar">
                <span className="code-card__dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="code-card__file">
                  <Terminal size={13} />
                  perfil.ts
                </span>
                <span className="code-card__status">
                  <CheckCircle2 size={13} />
                  online
                </span>
              </div>
              <pre className="code-card__body" tabIndex={-1}>
                <code>
                  {codeLines.map((line, lineIndex) => (
                    <span className="code-line" key={lineIndex}>
                      {line.map((token, tokenIndex) => (
                        <span className={token.className} key={tokenIndex}>
                          {token.text}
                        </span>
                      ))}
                    </span>
                  ))}
                </code>
              </pre>
              <div className="code-card__footer">
                <span>
                  <Sparkles size={14} />
                  En producción: ferreluc.ar · lucia.ferreluc.ar
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__stats">
          {heroStats.map((stat) => (
            <div className="hero__stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
