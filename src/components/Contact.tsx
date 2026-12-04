import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
} from 'lucide-react'
import { contact, mailtoLink, whatsappLink } from '../data/content'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcon'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const whatsappMessageLink = whatsappLink()

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copiedTimeout = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (copiedTimeout.current) window.clearTimeout(copiedTimeout.current)
    },
    [],
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      if (copiedTimeout.current) window.clearTimeout(copiedTimeout.current)
      copiedTimeout.current = window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = mailtoLink()
    }
  }

  return (
    <section className="section" id="contacto" aria-labelledby="contacto-title" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <SectionHeading
            id="contacto-title"
            index="06"
            eyebrow="Contacto"
            title={
              <>
                ¿Construimos algo{' '}
                <span className="gradient-text">juntos</span>?
              </>
            }
            description="Estoy disponible para roles Full Stack, Backend o Frontend y para proyectos freelance. Trabajo remoto, híbrido o presencial en San Rafael y Mendoza."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="contact-panel">
            <div className="contact-panel__main">
              <p className="contact-panel__kicker">
                <span className="status-dot" aria-hidden="true" />
                {contact.availability}
              </p>
              <h3>Hablemos de tu próximo proyecto o equipo.</h3>
              <p>
                Si buscás alguien que entienda el negocio, programe de punta a
                punta y pueda llevar una idea a producción, escribime. Respondo
                personalmente.
              </p>
              <div className="contact-panel__actions">
                <a
                  className="btn btn--primary"
                  href={mailtoLink('Contacto desde tu portfolio')}
                >
                  <Mail size={18} />
                  Escribime
                </a>
                <a
                  className="btn btn--ghost"
                  href={whatsappMessageLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsappIcon size={18} />
                  WhatsApp
                </a>
              </div>
              <div className="contact-panel__socials">
                <a href={contact.github} target="_blank" rel="noreferrer">
                  <GithubIcon size={16} />
                  GitHub
                </a>
                <a href={contact.linkedin} target="_blank" rel="noreferrer">
                  <LinkedinIcon size={16} />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="contact-panel__details">
              <button
                className={`contact-item contact-item--button${copied ? ' is-copied' : ''}`}
                type="button"
                onClick={copyEmail}
                aria-label={
                  copied
                    ? 'Email copiado al portapapeles'
                    : `Copiar email ${contact.email}`
                }
              >
                <span className="contact-item__icon">
                  <Mail size={18} />
                </span>
                <span>
                  <small>{copied ? 'Copiado' : 'Email'}</small>
                  <strong>{contact.email}</strong>
                </span>
                <span className="contact-item__action">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </span>
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email copiado al portapapeles' : ''}
              </span>

              <a
                className="contact-item"
                href={whatsappMessageLink}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-item__icon">
                  <WhatsappIcon size={18} />
                </span>
                <span>
                  <small>WhatsApp</small>
                  <strong>{contact.phoneDisplay}</strong>
                </span>
                <span className="contact-item__action">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <a className="contact-item" href={contact.cv} download>
                <span className="contact-item__icon">
                  <FileText size={18} />
                </span>
                <span>
                  <small>CV</small>
                  <strong>Descargar en PDF</strong>
                </span>
                <span className="contact-item__action">
                  <Download size={16} />
                </span>
              </a>

              <div className="contact-item">
                <span className="contact-item__icon">
                  <MapPin size={18} />
                </span>
                <span>
                  <small>Ubicación</small>
                  <strong>San Rafael, Mendoza</strong>
                </span>
              </div>

              <div className="contact-item">
                <span className="contact-item__icon">
                  <Clock size={18} />
                </span>
                <span>
                  <small>Modalidad</small>
                  <strong>Remoto · Híbrido · Presencial</strong>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
