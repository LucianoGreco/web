import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Award, ExternalLink, GraduationCap, X } from 'lucide-react'
import {
  certifications,
  education,
  type Certification,
} from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

function CertificateModal({
  cert,
  onClose,
}: {
  cert: Certification
  onClose: () => void
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    previousFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const activeElement = document.activeElement

      if (event.shiftKey && activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const inertTargets = [
      document.getElementById('contenido'),
      document.querySelector<HTMLElement>('.footer'),
      document.querySelector<HTMLElement>('.navbar'),
    ].filter((element): element is HTMLElement => element !== null)
    const inertBefore = inertTargets.map((element) => element.hasAttribute('inert'))

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    inertTargets.forEach((element) => element.setAttribute('inert', ''))
    panelRef.current
      ?.querySelector<HTMLElement>('.modal__close')
      ?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      inertTargets.forEach((element, index) => {
        if (!inertBefore[index]) element.removeAttribute('inert')
      })
      previousFocus.current?.focus()
    }
  }, [onClose])

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
      aria-describedby="cert-details"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="modal__panel"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal__close"
          type="button"
          onClick={onClose}
          aria-label="Cerrar certificado"
        >
          <X size={20} />
        </button>
        <img src={cert.image} alt={cert.alt} decoding="async" />
        <div className="modal__info">
          <div>
            <h3 id="cert-title">{cert.title}</h3>
            <p id="cert-details">
              {cert.org} · {cert.date} · {cert.detail}
            </p>
          </div>
          <a
            className="link-arrow"
            href={cert.image}
            target="_blank"
            rel="noreferrer"
            aria-label={`Abrir imagen del certificado ${cert.title} en una pestaña nueva`}
          >
            Abrir imagen
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </div>
  )
}

export function Education() {
  const [activeCert, setActiveCert] = useState<Certification | null>(null)
  const closeModal = useCallback(() => setActiveCert(null), [])

  return (
    <section className="section" id="formacion" aria-labelledby="formacion-title" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <SectionHeading
            id="formacion-title"
            index="05"
            eyebrow="Formación"
            title="Base técnica, certificada."
            description="Formación intensiva en desarrollo Full Stack y certificaciones que respaldan el stack."
          />
        </Reveal>

        <div className="education-grid">
          <Reveal className="edu-list">
            {education.map((item) => (
              <article className="edu-item" key={item.title}>
                <span className="edu-item__icon">
                  <GraduationCap size={19} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p className="edu-item__institution">{item.institution}</p>
                  <p className="edu-item__detail">{item.detail}</p>
                  <span className="edu-item__period">{item.period}</span>
                </div>
              </article>
            ))}
          </Reveal>

          <Reveal delay={100}>
            <div className="cert-head">
              <Award size={18} />
              <h3>Certificaciones</h3>
            </div>
            <div className="cert-grid">
              {certifications.map((cert) => (
                <button
                  className="cert-card"
                  type="button"
                  key={cert.title}
                  onClick={() => setActiveCert(cert)}
                  aria-label={`Ver certificado: ${cert.title}`}
                >
                  <span className="cert-card__thumb">
                    <img src={cert.image} alt={cert.alt} loading="lazy" />
                  </span>
                  <span className="cert-card__body">
                    <strong>{cert.title}</strong>
                    <span>
                      {cert.org} · {cert.date}
                    </span>
                    <span>{cert.detail}</span>
                  </span>
                  <span className="cert-card__action">
                    <ExternalLink size={16} />
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {activeCert
        ? createPortal(
            <CertificateModal cert={activeCert} onClose={closeModal} />,
            document.body,
          )
        : null}
    </section>
  )
}
