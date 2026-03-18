import { useEffect, useRef } from 'react'

interface Job {
  company:  string
  role:     string
  period:   string
  location: string
  logo?:    string        // path to logo image, e.g. '/logos/cisco.png'
  bullets:  string[]
  tags:     string[]
}

const JOBS: Job[] = [
  {
    company:  'Cisco',
    role:     'Software Engineering Intern',
    period:   'May 2025 – August 2025',
    location: 'RTP, Raleigh NC',
    logo: '/img/cisco-logo.png',
    bullets: [
      // ── ADD YOUR BULLET POINTS HERE ──
      "Developed a Python-based automation script to distribute CVE bugs for 350+ various packages identified by Ciscos internal Corona scanner.",
      "Improved remediation workflows and minimized triage efforts by 60%, saving over 30 work hours that would be needed to distribute bugs manually",
      "Developed a shell script leveraging a Cisco command-line tool that allowed for triage of 700+ bugs from the teams backlog stemming from an unexpected CVE flood",
    ],
    tags: ['Python', 'APIs', 'Agile', 'Shell scripting'],
  },
  {
    company:  'NC A&T State University',
    role:     'Teaching Assistant',
    period:   'January 2025 – Present',
    location: 'Greensboro, NC',
    logo: '/img/ncatlogo.png',
    bullets: [
      // ── ADD YOUR BULLET POINTS HERE ──
      'Support Dr. Kelvin Bryant in delivering coursework and grading for CS courses.',
      'Graded over 1500 assignments and exams, maintaining fair and consistent evaluation of student work',
      'Implemented autograding for assignments allowing for more fair and efficient assesment of work',
      'Assisted over 500 students with course material, providing clarification and guidance to ensure understanding of key computer science concepts'
    ],
    tags: ['Mentorship', 'Curriculum', 'Computer Science'],
  },
]

function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add('is-visible') },
      { threshold: 0.08 }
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

export default function Experience() {
  return (
    <section id="experience" className="bg-ink px-6 sm:px-10 py-24">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <FadeSection>
          <p className="text-[0.72rem] tracking-[0.14em] uppercase text-accent mb-3">
            Where I've Worked
          </p>
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight leading-tight text-white">
            Experience
          </h2>
          <div className="w-10 h-[1.5px] bg-accent mt-4 mb-14" />
        </FadeSection>

        {/* Job cards */}
        <div className="divide-y divide-edge">
          {JOBS.map((job, i) => (
            <FadeSection key={job.company} delay={i * 100}>
              <div className="py-10 grid grid-cols-[80px_1fr] sm:grid-cols-[100px_1fr] gap-6 sm:gap-10">

                {/* Logo */}
                <div className="pt-1">
                  {job.logo ? (
                    <img
                      src={job.logo}
                      alt={job.company}
                      className="w-16 h-16 object-contain"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-edge flex items-center justify-center">
                      <span className="text-[0.58rem] tracking-wider uppercase text-stone text-center leading-tight px-1">
                        {job.company.split(' ')[0]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-y-0.5 sm:gap-x-4 mb-1">
                    <h3 className="font-serif text-[1.25rem] sm:text-[1.4rem] font-bold tracking-tight text-white">
                      {job.company}
                    </h3>
                    <span className="text-[0.72rem] tracking-widest uppercase text-stone">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-[0.75rem] tracking-widest uppercase text-stone mb-4">
                    {job.role} · {job.location}
                  </p>
                  <ul className="space-y-2">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="text-[0.92rem] leading-[1.75] text-stone flex gap-3">
                        <span className="text-accent mt-[0.35rem] leading-none flex-shrink-0">—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {job.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 border border-edge text-[0.68rem] tracking-widest uppercase text-stone"
                      >
                        {tag}
                      </span>
                    ))}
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
