import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react'
import { gsap } from 'gsap'
import SoundToggle from './SoundToggle.jsx'
import { aboutContent } from '../data/about.js'

const navItems = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const nav = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const links = nav.current?.querySelectorAll('.nav-link') ?? []
    const listeners = []
    links.forEach((link) => {
      const move = (event) => {
        const rect = link.getBoundingClientRect()
        gsap.to(link, { x: (event.clientX - rect.left - rect.width / 2) * .12, y: (event.clientY - rect.top - rect.height / 2) * .2, duration: .35, ease: 'power3.out' })
      }
      const leave = () => gsap.to(link, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' })
      link.addEventListener('pointermove', move)
      link.addEventListener('pointerleave', leave)
      listeners.push(() => { link.removeEventListener('pointermove', move); link.removeEventListener('pointerleave', leave); gsap.killTweensOf(link) })
    })
    return () => listeners.forEach((cleanup) => cleanup())
  }, [])

  return (
    <header className="site-header">
<a
  className="wordmark interactive flex items-center gap-2 sm:gap-3 shrink-0 min-w-0"
  href="#top"
  aria-label="Harshita Joshi home"
>
  <span className="wordmark-mark shrink-0 scale-[0.85] sm:scale-100 origin-left">
    <span>H J</span>
  </span>

  <span className="wordmark-name min-w-0 flex flex-col">
    <span className="text-[12px] sm:text-sm whitespace-nowrap">
      Harshita Joshi
    </span>
    <small className="text-[9px] sm:text-[11px] whitespace-nowrap">
      CS student &amp; developer
    </small>
  </span>
</a>
      <nav ref={nav} className={`desktop-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {navItems.map((item, index) => <a key={item.label} className="nav-link interactive" href={item.href} onClick={() => setOpen(false)}><span className="nav-index">0{index + 1}</span>{item.label}<ArrowUpRight size={13} strokeWidth={1.7} /></a>)}
      </nav>
      <div className="header-actions">
        <SoundToggle />
        <a className="nav-resume interactive" href={aboutContent.resumeUrl} target="_blank" rel="noopener noreferrer" data-sound-click>
          <FileText size={13} strokeWidth={1.7} />
          <span>Resume</span>
        </a>
        <a className="availability interactive" href="mailto:harshitajoshi0409@gmail.com"><span className="availability-dot" />Open to internships</a>
      </div>
      <button className="menu-toggle interactive" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
  )
}
