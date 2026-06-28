import { motion } from 'framer-motion'
import { Crosshair, Scale, Server, Activity } from 'lucide-react'
import Section from './Section.jsx'

const features = [
  {
    icon: Crosshair,
    title: 'Automated Adversarial Red-Teaming',
    tag: 'Fuzzing',
    body: 'Manual prompting does not scale. Our engine programmatically generates thousands of edge-case scenarios — prompt injection, jailbreaks, and data-exfiltration attempts — to surface failures long before your users do.',
  },
  {
    icon: Scale,
    title: 'Scalable "Judge" Models',
    tag: 'Evaluation',
    body: 'Highly calibrated LLM judges assess every output for Factual Grounding, Safety & Compliance, and System Performance, giving you defensible, repeatable scores instead of gut feel.',
  },
  {
    icon: Server,
    title: 'High-Throughput Infrastructure',
    tag: 'Scale',
    body: 'Run millions of simulated voice and text conversations, powered by C#/.NET compute engines on AWS cloud-native architecture — built for the throughput enterprise evaluation demands.',
  },
  {
    icon: Activity,
    title: 'Continuous Observability',
    tag: 'Runtime',
    body: 'Evaluation is not a one-time gate. We run as a continuous runtime monitor that captures live production interactions, closing an automated feedback loop between deployment and safety.',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.21, 0.6, 0.35, 1] },
  }),
}

export default function FeaturesGrid() {
  return (
    <Section id="features" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Core Pillars
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The foundational thesis of the platform
          </h2>
          <p className="mt-4 text-slate-400">
            Four capabilities that turn AI reliability from a hope into a measured,
            continuously enforced guarantee.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-7 transition-colors hover:border-cyan-400/40"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-500/0 blur-3xl transition-colors duration-500 group-hover:bg-cyan-500/10" />
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                    <Icon size={20} />
                  </span>
                  <span className="rounded-full border border-slate-700 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-slate-400">
                    {f.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{f.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
