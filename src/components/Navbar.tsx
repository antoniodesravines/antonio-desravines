import { useEffect, useState } from 'react'

const links = [
  { label: 'About',      href: '#about'      },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Résumé',     href: '#resume'     },
  { label: 'Contact',    href: '#contact'    },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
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

      {/* Nav links — horizontal, always visible */}
      <ul className="flex items-center gap-5 sm:gap-8">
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
    </nav>
  )
}
