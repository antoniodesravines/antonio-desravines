import { useEffect, useState } from 'react'

const links = [
  { label: 'About',      href: '#about'      },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Résumé',     href: '#resume'     },
  { label: 'Contact',    href: '#contact'    },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [active,    setActive]    = useState('')
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on scroll
  useEffect(() => {
    const onScroll = () => setMenuOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight active section on scroll
  useEffect(() => {
    const ids = links.map(l => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50
          flex items-center justify-between
          px-6 sm:px-10 h-16
          bg-ink/95 backdrop-blur-md
          transition-shadow duration-300
          ${scrolled ? 'shadow-[0_2px_24px_rgba(0,0,0,0.5)]' : ''}
          border-b border-edge
        `}
      >
        {/* Name / Logo */}
        <a
          href="#about"
          className="font-serif font-bold text-[1.05rem] tracking-tight text-white whitespace-nowrap"
        >
          Antonio DesRavines
        </a>

        {/* Desktop nav links */}
        <ul className="hidden sm:flex items-center gap-5 sm:gap-8">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className={`
                  relative text-[0.72rem] sm:text-[0.78rem] font-medium tracking-widest uppercase
                  transition-colors duration-200
                  after:absolute after:bottom-[-3px] after:left-0 after:h-px after:bg-accent
                  after:transition-all after:duration-300
                  ${active === href.slice(1)
                    ? 'text-white after:w-full'
                    : 'text-stone hover:text-white after:w-0 hover:after:w-full'}
                `}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger button — mobile only */}
        <button
          className="sm:hidden flex flex-col justify-center gap-[5px] w-8 h-8 p-1"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className={`block h-px bg-white transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[7px] w-5' : 'w-5'}`} />
          <span className={`block h-px bg-white transition-all duration-300 w-5 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-px bg-white transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px] w-5' : 'w-5'}`} />
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`
          fixed top-16 left-0 right-0 z-40 sm:hidden
          bg-ink/98 backdrop-blur-md border-b border-edge
          transition-all duration-300 overflow-hidden
          ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        {links.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            onClick={() => setMenuOpen(false)}
            className={`
              block px-6 py-4 text-[0.78rem] tracking-widest uppercase font-medium
              border-b border-edge/40 transition-colors duration-200
              ${active === href.slice(1) ? 'text-accent' : 'text-stone hover:text-white'}
            `}
          >
            {label}
          </a>
        ))}
      </div>
    </>
  )
}
