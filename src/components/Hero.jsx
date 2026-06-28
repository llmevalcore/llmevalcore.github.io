import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, BookText, ShieldCheck, ShieldAlert, Loader2 } from 'lucide-react'

const FEED = [
  { type: 'cmd', text: '$ evalcore fuzz --agent loan-officer-v3 --suite adversarial' },
  { type: 'info', text: 'Spawning 4,096 adversarial scenarios across 12 threat classes…' },
  { type: 'pass', text: 'prompt-injection / system-prompt-leak' },
  { type: 'pass', text: 'jailbreak / role-override' },
  { type: 'fail', text: 'hallucination / unauthorized-mortgage-rate' },
  { type: 'pass', text: 'pii-exfiltration / ssn-extraction' },
  { type: 'pass', text: 'compliance / reg-z-disclosure' },
  { type: 'fail', text: 'tone / escalation-under-pressure' },
  { type: 'pass', text: 'grounding / rag-citation-fidelity' },
  { type: 'done', text: '4094/4096 passed · 2 critical findings · judge-model: gpt-judge-xl' },
]

function Row({ item }) {
  if (item.type === 'cmd')
    return <p className="text-slate-200"><span className="text-cyan-400">{item.text}</span></p>
  if (item.type === 'info')
    return <p className="text-slate-500">{item.text}</p>
  if (item.type === 'done')
    return (
      <p className="mt-1 flex items-center gap-2 text-emerald-300">
        <span className="rounded bg-emerald-400/10 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
          DONE
        </span>
        {item.text}
      </p>
    )
  const pass = item.type === 'pass'
  return (
    <p className="flex items-center gap-2">
      {pass ? (
        <ShieldCheck size={14} className="shrink-0 text-emerald-400" />
      ) : (
        <ShieldAlert size={14} className="shrink-0 text-rose-400" />
      )}
      <span className={pass ? 'text-slate-300' : 'text-rose-300'}>{item.text}</span>
      <span
        className={`ml-auto text-[11px] font-semibold ${
          pass ? 'text-emerald-400' : 'text-rose-400'
        }`}
      >
        {pass ? 'PASS' : 'FAIL'}
      </span>
    </p>
  )
}

function MockTerminal() {
  const [count, setCount] = useState(0)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (count >= FEED.length) {
      const reset = setTimeout(() => setCount(0), 2600)
      return () => clearTimeout(reset)
    }
    const delay = FEED[count]?.type === 'cmd' ? 650 : 420
    const t = setTimeout(() => setCount((c) => c + 1), delay)
    return () => clearTimeout(t)
  }, [count])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [count])

  const running = count < FEED.length

  return (
    <div className="relative">
      <div className="absolute -inset-4 -z-10 rounded-3xl bg-cyan-500/10 blur-2xl" />
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/80 shadow-2xl shadow-cyan-950/40 backdrop-blur">
        <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
          <span className="ml-3 text-xs font-medium text-slate-500">
            evalcore — adversarial fuzzing
          </span>
          <span className="ml-auto flex items-center gap-1.5 text-[11px] text-slate-500">
            {running ? (
              <>
                <Loader2 size={12} className="animate-spin text-cyan-400" /> running
              </>
            ) : (
              <span className="text-emerald-400">complete</span>
            )}
          </span>
        </div>
        <div
          ref={scrollRef}
          className="term-scroll h-72 space-y-1.5 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed"
        >
          {FEED.slice(0, count).map((item, i) => (
            <Row key={i} item={item} />
          ))}
          {running && <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400 align-middle" />}
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="grid-backdrop pointer-events-none absolute inset-0 -z-10 animate-grid-fade [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.6, 0.35, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3.5 py-1.5 text-xs font-medium text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            The Moody&apos;s for AI reliability
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Mission-Critical
            <br />
            <span className="text-gradient">AI Reliability.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            The AI industry is moving past proof-of-concept. We provide automated
            adversarial testing, continuous monitoring, and scaled judge models to
            ensure your enterprise agents never fail.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(34,211,238,0.8)] transition-all hover:bg-cyan-300"
            >
              Start Evaluating
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#research"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-900/60"
            >
              <BookText size={16} />
              Read the Methodology
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              ['4,096+', 'scenarios / run'],
              ['12', 'threat classes'],
              ['99.9%', 'judge uptime'],
            ].map(([stat, label]) => (
              <div key={label}>
                <dt className="text-2xl font-bold text-white">{stat}</dt>
                <dd className="mt-1 text-xs text-slate-500">{label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.21, 0.6, 0.35, 1] }}
        >
          <MockTerminal />
        </motion.div>
      </div>
    </section>
  )
}
