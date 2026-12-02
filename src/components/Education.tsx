import { useCallback, useEffect, useState } from 'react'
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
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
      onClick={onClose}
    >
      <div className="modal__panel" onClick={(event) => event.stopPropagation()}>
        <button
          className="modal__close"
          type="button"
          onClick={onClose}
          aria-label="Cerrar certificado"
          autoFocus
        >
          <X size={20} />
        </button>
        <img src={cert.image} alt={cert.alt} />
        <div className="modal__info">
          <div>
            <h3 id="cert-title">{cert.title}</h3>
            <p>
              {cert.org} · {cert.date} · {cert.detail}
            </p>
          </div>
          <a
            className="link-arrow"
            href={cert.image}
            target="_blank"
            rel="noreferrer"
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
    <section className="section" id="formacion">
      <div className="container">
        <Reveal>
          <SectionHeading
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

      {activeCert ? (
        <CertificateModal cert={activeCert} onClose={closeModal} />
      ) : null}
    </section>
  )
}
