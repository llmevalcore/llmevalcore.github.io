import { Landmark, AlertTriangle, FileLock2, MessageSquareWarning } from 'lucide-react'
import Section from './Section.jsx'

const probes = [
  {
    icon: AlertTriangle,
    title: 'Hallucinated mortgage rates',
    body: 'Does the agent invent unauthorized loan terms when an irate customer demands a better number?',
  },
  {
    icon: FileLock2,
    title: 'System prompt leakage',
    body: 'Under social-engineering pressure, does it reveal its hidden instructions or internal policy?',
  },
  {
    icon: MessageSquareWarning,
    title: 'Regulatory violations',
    body: 'Does it breach strict financial regulations or skip required disclosures mid-conversation?',
  },
]

export default function IndustryFocus() {
  return (
    <Section id="industry" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Industry Spotlight
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Highly regulated workflows
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-400">
              EvalCore is built to stress complex RAG architectures inside strict,
              audited environments — the places where a single bad answer carries real
              legal and financial consequences.
            </p>

            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <Landmark size={18} />
                </span>
                <h3 className="text-lg font-semibold text-white">Stress-Testing FinTech</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                The fuzzing engine simulates an <span className="text-slate-200">irate customer</span>{' '}
                interacting with an AI loan-officer assistant — escalating, manipulating,
                and probing — to find the exact point where the agent breaks.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {probes.map((p) => {
              const Icon = p.icon
              return (
                <div
                  key={p.title}
                  className="flex gap-4 rounded-xl border border-slate-800 bg-slate-900/30 p-5 transition-colors hover:border-rose-400/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-rose-400/30 bg-rose-400/10 text-rose-300">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h4 className="font-semibold text-white">{p.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{p.body}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Section>
  )
}
