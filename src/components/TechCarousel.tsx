import { useRef, useState, useEffect } from 'react'

interface Tech {
  name: string
  logo: string
}

const TECH: Tech[] = [
  { name: 'Python',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Java',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { name: 'C++',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
  { name: 'JavaScript',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript',  logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'React',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'HTML',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Git',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Linux',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
  { name: 'Node.js',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  // ── ADD MORE TECHS HERE ──
  // { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
]

// Doubled for seamless infinite scroll
const LOOPED_TECH = [...TECH, ...TECH]

export default function TechCarousel() {
  const trackRef  = useRef<HTMLDivElement>(null)
  const [hinted, setHinted] = useState(false)

  // Show hint arrow animation once on mount, then fade it out
  useEffect(() => {
    const t = setTimeout(() => setHinted(true), 800)
    return () => clearTimeout(t)
  }, [])

  // Infinite scroll: when the user reaches the end of the first set,
  // silently jump back to the start (same items, no visual gap)
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const handleScroll = () => {
      const half = el.scrollWidth / 2
      if (el.scrollLeft >= half) {
        el.scrollLeft -= half
      }
    }
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [])

  // Mouse drag-to-scroll
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0 })

  const onMouseDown = (e: React.MouseEvent) => {
    const el = trackRef.current!
    drag.current = { active: true, startX: e.pageX - el.offsetLeft, scrollLeft: el.scrollLeft }
    el.style.cursor = 'grabbing'
  }
  const onMouseUp = () => {
    drag.current.active = false
    trackRef.current!.style.cursor = 'grab'
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (!drag.current.active) return
    e.preventDefault()
    const el   = trackRef.current!
    const x    = e.pageX - el.offsetLeft
    const walk = (x - drag.current.startX) * 1.2
    el.scrollLeft = drag.current.scrollLeft - walk
  }

  return (
    <div className="bg-mist border-y border-edge py-10 overflow-hidden">

      {/* Label + swipe hint */}
      <div className="flex items-center gap-3 mb-5 px-6 max-w-5xl mx-auto">
        <span className="text-[0.68rem] tracking-[0.14em] uppercase text-accent font-medium">
          Tools I've Used
        </span>
        <span
          className={`
            flex items-center gap-1 text-[0.65rem] text-stone/70 tracking-wide
            transition-opacity duration-700
            ${hinted ? 'opacity-0' : 'opacity-100'}
          `}
        >
          {/* animated arrow */}
          <span className="inline-block animate-bounce">→</span>
          swipe to explore
        </span>
      </div>

      {/* Scrollable track */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-mist to-transparent pointer-events-none z-10" />
        <div
          ref={trackRef}
          className="
            flex gap-0 overflow-x-auto scrollbar-hide
            cursor-grab select-none
            px-6
          "
          onMouseDown={onMouseDown}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onMouseMove={onMouseMove}
        >
          {LOOPED_TECH.map(({ name, logo }, i) => (
            <div
              key={`${name}-${i}`}
              className="
                flex flex-col items-center gap-2
                px-7 py-2 flex-shrink-0
                transition-transform duration-200 hover:-translate-y-1
              "
            >
              <img
                src={logo}
                alt={name}
                draggable={false}
                className="w-9 h-9 object-contain transition-all duration-200"
              />
              <span className="text-[0.68rem] tracking-[0.06em] uppercase text-stone whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* Fade edge hint (right) — sits on top of the scroll track */}
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-mist to-transparent pointer-events-none" />
      </div>
    </div>
  )
}
