import { Mail } from 'lucide-react'
import {
  contact,
  mailtoLink,
  navItems,
  whatsappLink,
} from '../data/content'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcon'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <span className="brand__mark">LG</span>
            <div>
              <strong>Luciano Greco</strong>
              <span>{contact.role}</span>
            </div>
          </div>

          <nav className="footer__nav" aria-label="Navegación del pie">
            {navItems.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer__socials">
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={17} />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <WhatsappIcon size={17} />
            </a>
            <a href={mailtoLink()} aria-label="Enviar email">
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {currentYear} Luciano Greco. Todos los derechos reservados.
          </span>
          <span>Diseñado y desarrollado con React, TypeScript y Vite.</span>
        </div>
      </div>
    </footer>
  )
}
