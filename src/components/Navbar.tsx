import { useEffect, useState } from 'react'
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react'
import { contact, navItems } from '../data/content'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcon'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const ids = ['inicio', ...navItems.map((item) => item.href.slice(1))]
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -52% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          className="brand"
          href="#inicio"
          aria-label="Luciano Greco — Inicio"
          onClick={() => setOpen(false)}
        >
          <span className="brand__mark">LG</span>
          <span className="brand__text">
            <strong>Luciano Greco</strong>
            <small>Full Stack Developer</small>
          </span>
        </a>

        <nav
          className={`nav${open ? ' nav--open' : ''}`}
          aria-label="Navegación principal"
        >
          <ul className="nav__list">
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1)
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={isActive ? 'is-active' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <a
            className="btn btn--primary btn--sm nav__cta"
            href={`mailto:${contact.email}`}
          >
            Hablemos
            <ArrowUpRight size={16} />
          </a>

          <div className="nav__meta">
            <p>San Rafael, Mendoza</p>
            <a className="nav__email" href={`mailto:${contact.email}`}>
              <Mail size={16} />
              {contact.email}
            </a>
            <div className="nav__socials">
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsappIcon size={18} />
              </a>
            </div>
          </div>
        </nav>

        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
