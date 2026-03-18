import { useEffect, useRef } from 'react'

function FadeSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add('is-visible') },
      { threshold: 0.1 }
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

export default function Resume() {
  return (
    <section id="resume" className="bg-ink px-6 sm:px-10 py-24">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-center">

          {/* Left: text + download */}
          <FadeSection>
            <p className="text-[0.72rem] tracking-[0.14em] uppercase text-accent mb-3">
              My Background
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight leading-tight text-white">
              Résumé
            </h2>
            <div className="w-10 h-[1.5px] bg-accent mt-4 mb-8" />

            <p className="text-[0.95rem] leading-[1.8] text-stone mb-8">
              A full overview of my education, work experience, technical skills, and
              extracurricular involvement. Download a copy below.
            </p>

            {/*
              ── UPDATE THIS HREF ──
              Place your resume PDF in the /public folder as:
                public/Antonio_DesRavines_Resume.pdf
              Then the href below will work automatically after `npm run build`.
            */}
            <a
              href="public/Antonio_DesRavines_Resume.pdf"
              download
              className="
                inline-flex items-center gap-2
                px-6 py-3 bg-accent text-ink
                text-[0.78rem] font-medium tracking-widest uppercase
                transition-all duration-200 hover:bg-[#38bdf8] hover:-translate-y-px
              "
            >
              Download PDF ↓
            </a>
          </FadeSection>

          {/* Right: decorative resume preview card */}
          <FadeSection delay={150}>
            <div className="relative">
              {/* Shadow accent */}
              <div className="absolute top-4 left-4 right-[-12px] bottom-[-12px] border border-accent/30" />
                <iframe
                  src="/Antonio_DesRavines_Resume.pdf#toolbar=0&navpanes=0"
                  title="Résumé Preview"
                  className="relative z-10 w-full aspect-[8.5/11] border border-edge"
                />
            </div>
          </FadeSection>

        </div>
      </div>
    </section>
  )
}
