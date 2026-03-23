import { useEffect, useRef } from 'react'

interface Project {
  name:        string
  description: string
  media?:      string   // path to image or gif, e.g. '/projects/ev-demo.gif'
  stack:       string[]
  github?:     string
  demo?:       string
}

// ── ADD / REMOVE PROJECTS HERE ──
const PROJECTS: Project[] = [
  {
    name:        'Intermural stat tracker',
    description: 'Developed a web application supporting statistics of intermural basketball leagues. Managing data for over players league-wide, including schedules, stats, and team history.',
    media: '/vid/stat-tracker-demo.gif',
    stack:   ['React', 'TailwindCSS', 'SQL', 'Node.js'],
    github:  'https://github.com/itsjustej/StatTracker',
  },
  {
    name:        'Brick Breaker',
    description: 'A full recreation of the classic Brick Breaker game in JavaFX, complete with profile selection, persistent score tracking, and multi-level game progression logic.',
    media: '/vid/brick-breaker-demo.gif',
    stack:   ['Java', 'JavaFX', 'OOP'],
    github:  'https://github.com/antoniodesravines/BrickBreakerGame',
  },
  {
    name:        'Custom Unix Shell',
    description: 'A C++ implementation of a Unix shell supporting command parsing, piping, I/O redirection, and process management — built to deepen understanding of OS-level systems programming.',
    media: '/vid/shell-demo.gif',
    stack:   ['C++', 'Systems Programming', 'Unix'],
    github:  'https://github.com/antoniodesravines/shell-project',
  },
  {
    name:        'FLARE',
    description: 'An AI-powered operations dashboard built to detect equipment failures before they happen, automate engineer dispatch, and generate incident reports in real time. Placed first at North Carolina A&T State University’s 2026 Hackathon.',
    media: '/vid/Chevron-demo.gif',
    stack:   ['React', 'JavaScript', 'HTML', 'CSS', 'SQL'],
    github:  'https://github.com/ifwoctopi/Chevron-Hackathon',
  },
  // ── PASTE A NEW PROJECT BLOCK HERE WHEN YOU'RE READY ──
  // {
  //   name:        'My New Project',
  //   description: 'What it does and why it matters.',
  //   media:       '/projects/new-project.gif',
  //   stack:       ['React', 'TypeScript'],
  //   github:      'https://github.com/yourusername/new-project',
  //   demo:        'https://yourproject.vercel.app',
  // },
]

function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add('is-visible') },
      { threshold: 0.06 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className="fade-up opacity-0 [&.is-visible]:animate-fadeUp"
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="bg-mist px-6 sm:px-10 py-24">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <FadeSection>
          <p className="text-[0.72rem] tracking-[0.14em] uppercase text-accent mb-3">
            What I've Built
          </p>
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight leading-tight text-white">
            Projects
          </h2>
          <div className="w-10 h-[1.5px] bg-accent mt-4 mb-14" />
        </FadeSection>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-edge">
          {PROJECTS.map((project, i) => (
            <FadeSection key={project.name} delay={i * 80}>
              <div className="bg-ink group h-full flex flex-col overflow-hidden hover:scale-[1.01] transition-transform duration-300 hover:z-10 relative">

                {/* Media */}
                {project.media ? (
                  <img
                    src={project.media}
                    alt={project.name}
                    className="w-full aspect-video object-cover transition-all duration-300"
                  />
                ) : (
                  <div className="w-full aspect-video bg-edge flex items-center justify-center">
                    <span className="text-[0.7rem] tracking-widest uppercase text-stone">
                      Screenshot / GIF
                    </span>
                  </div>
                )}

                {/* Body */}
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <h3 className="font-serif text-[1.15rem] font-bold tracking-tight leading-snug text-white">
                    {project.name}
                  </h3>
                  <p className="text-[0.875rem] leading-[1.75] text-stone flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {project.stack.map(s => (
                      <span
                        key={s}
                        className="px-2.5 py-1 bg-mist border border-edge text-[0.65rem] tracking-widest uppercase text-stone"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[0.72rem] tracking-widest uppercase text-accent font-medium border-b border-accent pb-px hover:opacity-70 transition-opacity"
                      >
                        GitHub ↗
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[0.72rem] tracking-widest uppercase text-accent font-medium border-b border-accent pb-px hover:opacity-70 transition-opacity"
                      >
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </FadeSection>
          ))}
        </div>

      </div>
    </section>
  )
}
