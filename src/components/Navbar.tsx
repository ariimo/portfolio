'use client'

import { useEffect, useState } from 'react'
import { navLinks, navSocials } from '../content'
import styles from './Navbar.module.css'

// Scroll distance (px) after which the navbar switches to its solid bar.
const SCROLL_THRESHOLD = 60

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  // Menu of the phone layout; the desktop layout always shows its links.
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''} ${open ? styles.open : ''}`}>
      <a className={styles.brand} href="#top" onClick={() => setOpen(false)}>
        ariimo
      </a>
      <button
        type="button"
        className={styles.toggle}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={styles.nav} id="site-menu">
        {navLinks.map((link) => (
          <a key={link.href} className={styles.link} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <ul className={styles.socials}>
          {navSocials.map((social) => (
            <li key={social.label}>
              <a className={styles.social} href={social.href} aria-label={social.label}>
                <img src={social.icon} alt="" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
