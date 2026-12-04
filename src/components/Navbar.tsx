import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Download, Mail, Menu, X } from 'lucide-react'
import { contact, mailtoLink, navItems } from '../data/content'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcon'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const navRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const main = document.getElementById('contenido')
    const footer = document.querySelector<HTMLElement>('.footer')

    if (open) {
      main?.setAttribute('inert', '')
      footer?.setAttribute('inert', '')
      window.requestAnimationFrame(() => {
        navRef.current?.querySelector<HTMLElement>('a, button')?.focus()
      })
    } else {
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
    }

    return () => {
      document.body.classList.remove('menu-open')
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
    }
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        window.requestAnimationFrame(() => toggleRef.current?.focus())
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const navigateTo = (href: string) => {
    setOpen(false)
    const target = document.querySelector<HTMLElement>(href)
    if (target) {
      window.setTimeout(() => target.focus({ preventScroll: true }), 0)
    }
  }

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
          onClick={() => navigateTo('#inicio')}
        >
          <span className="brand__mark">LG</span>
          <span className="brand__text">
            <strong>Luciano Greco</strong>
            <small>{contact.role}</small>
          </span>
        </a>

        <nav
          ref={navRef}
          id="primary-nav"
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
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => navigateTo(item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <a
            className="btn btn--primary btn--sm nav__cta"
            href={mailtoLink('Hablemos desde tu portfolio')}
            onClick={() => setOpen(false)}
          >
            Hablemos
            <ArrowUpRight size={16} />
          </a>

          <div className="nav__meta">
            <p>San Rafael, Mendoza</p>
            <a className="nav__email" href={mailtoLink()} onClick={() => setOpen(false)}>
              <Mail size={16} />
              {contact.email}
            </a>
            <a
              className="btn btn--ghost btn--sm nav__cv"
              href={contact.cv}
              download
              onClick={() => setOpen(false)}
            >
              <Download size={16} />
              Descargar CV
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
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
