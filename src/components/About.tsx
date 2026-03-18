import { useEffect, useRef } from 'react'

export default function About() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('is-visible') },
      { threshold: 0.1 }
    )
    const children = ref.current?.querySelectorAll('.fade-up')
    children?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen flex items-center pt-16 px-6 sm:px-10 bg-ink"
    >
      <div className="max-w-5xl mx-auto w-full py-20 grid grid-cols-1 md:grid-cols-[1fr_320px] gap-16 md:gap-20 items-center">

        {/* Text */}
        <div className="fade-up opacity-0 [&.is-visible]:animate-fadeUp">
          <h1 className="font-serif text-[clamp(3rem,7vw,5.5rem)] font-bold leading-[1.03] tracking-tight mb-6">
            Antonio<br />
            <em className="not-italic text-accent">DesRavines</em>
          </h1>
          <p className="text-[0.97rem] leading-[1.8] text-stone max-w-[500px]">
            I'm a Computer Science student at North Carolina A&T State University with a
            passion for building solutions to real-world problems. Growing up, I always had an interest in
            learning how things work. From taking apart pens and mechanical pencils, to learning block code
            in elementary school to make my own "video games", I always had a feeling engineering was for me.
            I originally enrolled at A&T to be a computer engineer. However, during my sophomore year I grew
            closer and closer to coding. After landing my first internship for software engineering at Cisco,
            my newfound interest drove me to switch my major to computer science the summer prior to my junior year.
            Now, I continue to foster my love for tech through mentoring, learning new things, and continuing to create. When I'm not coding,
            You can find me at the gym, listening to music, or spending time with my family.
          </p>
          <a
            href="#contact"
            className="
              inline-flex items-center gap-2 mt-8
              px-6 py-3 bg-accent text-ink
              text-[0.78rem] font-medium tracking-widest uppercase
              transition-all duration-200 hover:bg-[#38bdf8] hover:-translate-y-px
            "
          >
            Get in Touch →
          </a>
        </div>

        {/* Photo */}
        <div
          className="fade-up opacity-0 [&.is-visible]:animate-fadeUp [animation-delay:150ms] relative"
          style={{ animationDelay: '150ms' }}
        >
          {/* Offset border accent */}
          <div className="absolute top-4 left-4 right-[-16px] bottom-[-16px] border border-accent/40" />

          <img
              src="/img/Antonio DesRavines Headshot.JPG"
              alt="Antonio DesRavines"
              className="relative z-10 w-full aspect-[3/4] object-cover object-top"
            />
        </div>

      </div>
    </section>
  )
}
