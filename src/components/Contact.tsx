import { useEffect, useRef, useState, FormEvent } from 'react'
import emailjs from '@emailjs/browser'

const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  as string
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  as string
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string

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

export default function Contact() {
  const formRef   = useRef<HTMLFormElement>(null)
  const [status,  setStatus]  = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return

    if (!EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      formRef.current.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-mist px-6 sm:px-10 py-24">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-start">

          {/* Left: info */}
          <FadeSection>
            <p className="text-[0.72rem] tracking-[0.14em] uppercase text-accent mb-3">
              Let's Connect
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight leading-tight text-white">
              Contact Me
            </h2>
            <div className="w-10 h-[1.5px] bg-accent mt-4 mb-8" />

            <p className="text-[0.95rem] leading-[1.8] text-stone mb-8">
              Whether you have an opportunity, a question, or just want to say hello —
              my inbox is always open.
            </p>

            <div className="space-y-4 text-[0.88rem] text-stone">
              {/* ── UPDATE THESE ── */}
              <div className="flex gap-3">
                <span className="font-medium text-white w-20 flex-shrink-0">Email</span>
                <a href="mailto:antonio.desravines@gmail.com" className="hover:text-accent transition-colors">
                  antonio.desravines@gmail.com
                </a>
              </div>
              <div className="flex gap-3">
                <span className="font-medium text-white w-20 flex-shrink-0">Location</span>
                <span>Greensboro, NC</span>
              </div>
              <div className="flex gap-3">
                <span className="font-medium text-white w-20 flex-shrink-0">LinkedIn</span>
                <a
                  href="https://linkedin.com/in/antonio-desravines"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  www.linkedin.com/in/antonio-desravines
                </a>
              </div>
              <div className="flex gap-3">
                <span className="font-medium text-white w-20 flex-shrink-0">GitHub</span>
                <a
                  href="https://github.com/antoniodesravines"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  github.com/antoniodesravines
                </a>
              </div>
            </div>
          </FadeSection>

          {/* Right: form */}
          <FadeSection delay={150}>
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.68rem] tracking-[0.1em] uppercase text-stone">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="from_first"
                    placeholder="Jane"
                    required
                    className="
                      px-4 py-3 border-[1.5px] border-edge bg-ink
                      font-sans text-[0.88rem] text-white placeholder:text-stone/50
                      outline-none focus:border-accent transition-colors
                    "
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[0.68rem] tracking-[0.1em] uppercase text-stone">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="from_last"
                    placeholder="Doe"
                    required
                    className="
                      px-4 py-3 border-[1.5px] border-edge bg-ink
                      font-sans text-[0.88rem] text-white placeholder:text-stone/50
                      outline-none focus:border-accent transition-colors
                    "
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[0.68rem] tracking-[0.1em] uppercase text-stone">
                  Email Address
                </label>
                <input
                  type="email"
                  name="from_email"
                  placeholder="jane@example.com"
                  required
                  className="
                    px-4 py-3 border-[1.5px] border-edge bg-ink
                    font-sans text-[0.88rem] text-white placeholder:text-stone/50
                    outline-none focus:border-accent transition-colors
                  "
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[0.68rem] tracking-[0.1em] uppercase text-stone">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Internship Opportunity"
                  required
                  className="
                    px-4 py-3 border-[1.5px] border-edge bg-ink
                    font-sans text-[0.88rem] text-white placeholder:text-stone/50
                    outline-none focus:border-accent transition-colors
                  "
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[0.68rem] tracking-[0.1em] uppercase text-stone">
                  Message
                </label>
                <textarea
                  name="message"
                  placeholder="Hi Antonio, I wanted to reach out about..."
                  required
                  rows={5}
                  className="
                    px-4 py-3 border-[1.5px] border-edge bg-ink
                    font-sans text-[0.88rem] text-white placeholder:text-stone/50
                    outline-none focus:border-accent transition-colors resize-none
                  "
                />
              </div>

              {/* Status */}
              {status === 'success' && (
                <p className="text-[0.82rem] text-green-400">
                  ✓ Message sent! I'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-[0.82rem] text-red-400">
                  {'✗ Something went wrong. Please try emailing me directly.'}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="
                  self-start mt-1 px-8 py-3 bg-accent text-ink
                  text-[0.78rem] font-medium tracking-widest uppercase
                  transition-all duration-200
                  hover:bg-[#38bdf8] hover:-translate-y-px
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0
                "
              >
                {status === 'sending' ? 'Sending…' : 'Send Message →'}
              </button>

            </form>
          </FadeSection>

        </div>
      </div>
    </section>
  )
}
