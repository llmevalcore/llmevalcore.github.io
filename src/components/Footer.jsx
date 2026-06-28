import { Github, BookOpen, ShieldCheck } from 'lucide-react'

const groups = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Industry Solutions', href: '#industry' },
      { label: 'Research', href: '#research' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Documentation', href: '#', icon: BookOpen },
      { label: 'GitHub', href: 'https://github.com/llmevalcore', icon: Github },
      { label: 'Privacy Policy', href: '#', icon: ShieldCheck },
    ],
  },
]

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-800/80 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 animate-glow-pulse" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
              </span>
              <span className="text-lg font-semibold tracking-tight text-white">
                Eval<span className="text-cyan-400">Core</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              Mission-critical AI reliability for the enterprise. Automated adversarial
              testing, scaled judge models, and continuous observability.
            </p>
            <a
              href="mailto:hello@evalcore.ai"
              className="mt-6 inline-flex rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              Book a Demo
            </a>
          </div>

          {groups.map((group) => (
            <div key={group.heading}>
              <h4 className="text-sm font-semibold text-white">{group.heading}</h4>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => {
                  const Icon = link.icon
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-cyan-300"
                      >
                        {Icon && <Icon size={14} />}
                        {link.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 sm:flex-row">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} EvalCore. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Bridging theoretical AI safety with enterprise production.
          </p>
        </div>
      </div>
    </footer>
  )
}
