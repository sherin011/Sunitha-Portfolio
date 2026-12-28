'use client'

import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Stack'],
  ['projects', 'Work'],
  ['beyond', 'Beyond'],
  ['journey', 'Journey'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [raised, setRaised] = useState(false)
  const [current, setCurrent] = useState('home')
  const bridge = useRef<HTMLDivElement>(null)
  const { resolvedTheme, setTheme } = useTheme()
  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id))
    function update() {
      const range = document.documentElement.scrollHeight - innerHeight
      const ratio = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0
      let active = 'home'
      for (const el of sections) if (el && el.getBoundingClientRect().top <= 100) active = el.id
      if (scrollY >= range - 5) {
        // On tall displays both final sections can fit above the footer.
        const requested = sections.find((el) => el && '#' + el.id === location.hash)
        active = requested && requested.getBoundingClientRect().top >= 60 ? requested.id : 'contact'
      }
      if (bridge.current) {
        bridge.current.style.setProperty('--crossed', ratio * 100 + '%')
        bridge.current.setAttribute('aria-valuenow', String(Math.round(ratio * 100)))
      }
      setCurrent(active)
      setRaised(scrollY > 60)
    }
    function escape(e: KeyboardEvent) {
      if (
        e.key === 'Escape' &&
        document.getElementById('menu-button')?.getAttribute('aria-expanded') === 'true'
      ) {
        setOpen(false)
        document.getElementById('menu-button')?.focus()
      }
    }
    update()
    // Expanding a project or a role changes the distance to the footer.
    const size = new ResizeObserver(update)
    size.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('hashchange', update)
    window.addEventListener('resize', update)
    window.addEventListener('keydown', escape)
    return () => {
      size.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('keydown', escape)
    }
  }, [])
  return (
    <header
      className={'mast ' + (raised || open ? 'scrolled' : '')}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a
          className="brand"
          href="#home"
          onClick={() => setOpen(false)}
          aria-label="SP · Sunitha home"
        >
          <svg width="52" height="39" viewBox="0 0 60 34" aria-hidden>
            <g transform="translate(7 0) skewX(-12)">
              <path fill="#9153ff" d="M26 2H6L1 7V16L5 20H18V25H4L0 32H20L25 27V17L21 13H8V9H22Z" />
              <path
                fill="#b58aff"
                fillRule="evenodd"
                d="M28 2H47L52 7V18L47 23H35V32H28ZM35 9V16H44L45 15V10L44 9Z"
              />
            </g>
          </svg>
          Sunitha<span>.</span>
        </a>
        <button
          type="button"
          className="round menu"
          id="menu-button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'expanded' : ''}>
          {links.map(([id, title]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={current === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="controls">
          <button
            type="button"
            className="round toggle"
            aria-label="Toggle light and dark mode"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          >
            <Sun size={20} />
            <Moon size={20} />
          </button>
          <a href="#contact" className="talk" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <div
        className="bridge-progress"
        ref={bridge}
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuenow={0}
      >
        <span className="bridge-track" />
        <span className="bridge-track bridge-crossed" />
        <span className="bridge-beacon" />
      </div>
    </header>
  )
}
