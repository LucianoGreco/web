import { useState } from 'react'
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin } from 'lucide-react'
import { contact } from '../data/content'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcon'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const whatsappLink = `${contact.whatsapp}?text=${encodeURIComponent(
  'Hola Luciano, vi tu portfolio y me gustaría contactarte.',
)}`

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <section className="section" id="contacto">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Contacto"
            title={
              <>
                ¿Construimos algo{' '}
                <span className="gradient-text">juntos</span>?
              </>
            }
            description="Estoy disponible para roles Full Stack, Backend o Frontend. Trabajo remoto, híbrido o presencial en San Rafael y Mendoza."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="contact-panel">
            <div className="contact-panel__main">
              <p className="contact-panel__kicker">
                <span className="status-dot" />
                Disponible para trabajar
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
                  href={`mailto:${contact.email}`}
                >
                  <Mail size={18} />
                  Escribime
                </a>
                <a
                  className="btn btn--ghost"
                  href={whatsappLink}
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
                className="contact-item contact-item--button"
                type="button"
                onClick={copyEmail}
                aria-label={copied ? 'Email copiado' : 'Copiar email'}
              >
                <span className="contact-item__icon">
                  <Mail size={18} />
                </span>
                <span>
                  <small>Email</small>
                  <strong>{contact.email}</strong>
                </span>
                <span className="contact-item__action">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </span>
              </button>

              <a
                className="contact-item"
                href={whatsappLink}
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
