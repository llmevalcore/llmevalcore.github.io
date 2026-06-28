import { FlaskConical, ArrowRight } from 'lucide-react'
import Section from './Section.jsx'

export default function ResearchCTA() {
  return (
    <Section id="research" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-950 p-10 sm:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
              <FlaskConical size={13} />
              Research &amp; Vision
            </span>

            <h2 className="mt-6 max-w-3xl text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
              Bridging theoretical AI safety with enterprise production.
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
              Our evaluation methodologies tackle the massive open research questions in
              AI reliability, ensuring your deployments are backed by rigorous,
              foundational science — not marketing claims.
            </p>

            <div className="mt-8">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-400/50 hover:bg-slate-900/60"
              >
                Explore our research
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
