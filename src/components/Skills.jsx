import useOnScreen from '../hooks/useOnScreen'
import { motion } from 'framer-motion'

const portfolioSource = 'https://github.com/9vxt/portfolio-9vxt'

const categories = [
  {
    title: 'embedded_systems',
    icon: '⚙',
    skills: [
      {
        name: 'C++',
        tier: 'Core',
        summary: 'Used for embedded calculator and OS work.',
        evidence: [
          { label: 'ESP32-S3 Calculator', href: '#project-calculator' },
          { label: 'Rucyd OS', href: '#project-rucyd-os' },
        ],
      },
      {
        name: 'C',
        tier: 'Core',
        summary: 'Used in the Rucyd OS NoMMU framework.',
        evidence: [{ label: 'Rucyd OS', href: '#project-rucyd-os' }],
      },
      {
        name: 'ESP32-S3',
        tier: 'Core',
        summary: 'Target platform for embedded and OS projects.',
        evidence: [
          { label: 'ESP32-S3 Calculator', href: '#project-calculator' },
          { label: 'Rucyd OS', href: '#project-rucyd-os' },
        ],
      },
      {
        name: 'Python / MicroPython',
        tier: 'Working knowledge',
        summary: 'Used alongside C++ in the calculator execution engine.',
        evidence: [{ label: 'ESP32-S3 Calculator', href: '#project-calculator' }],
      },
    ],
  },
  {
    title: 'systems_and_learning',
    icon: '⎔',
    skills: [
      {
        name: 'Linux / NoMMU',
        tier: 'Working knowledge',
        summary: 'Explored through a lightweight framework for ESP32-S3.',
        evidence: [{ label: 'Rucyd OS architecture', href: '#project-rucyd-os' }],
      },
      {
        name: 'Memory validation',
        tier: 'Working knowledge',
        summary: 'Software-defined access checks using a tagged object registry.',
        evidence: [{ label: 'Rucyd OS architecture', href: '#project-rucyd-os' }],
      },
      {
        name: 'Rust',
        tier: 'Exploring',
        summary: 'Currently studying systems programming and ownership.',
        evidence: [{ label: 'Rust learning track', href: '#learning' }],
      },
      {
        name: 'Assembly / CPU architecture',
        tier: 'Exploring',
        summary: 'Currently studying assembly and processor fundamentals.',
        evidence: [{ label: 'Assembly learning track', href: '#learning' }],
      },
    ],
  },
  {
    title: 'web_and_gpu_demos',
    icon: '◈',
    skills: [
      {
        name: 'JavaScript',
        tier: 'Working knowledge',
        summary: 'Used for interactive browser demos and rendering.',
        evidence: [
          { label: 'WASM benchmark', href: '#wasm' },
          { label: 'Solar system demo', href: '#gpu' },
        ],
      },
      {
        name: 'TypeScript / React',
        tier: 'Working knowledge',
        summary: 'Used to build this portfolio and its interactive UI.',
        evidence: [{ label: 'Portfolio source', href: portfolioSource }],
      },
      {
        name: 'WebAssembly',
        tier: 'Working knowledge',
        summary: 'C++ modules power the benchmark and solar simulation demos.',
        evidence: [
          { label: 'WASM benchmark', href: '#wasm' },
          { label: 'Solar system demo', href: '#gpu' },
        ],
      },
      {
        name: 'WebGPU',
        tier: 'Working knowledge',
        summary: 'Used to render the interactive solar system simulation.',
        evidence: [{ label: 'Solar system demo', href: '#gpu' }],
      },
      {
        name: 'Three.js / React Three Fiber',
        tier: 'Working knowledge',
        summary: 'Used for the optional 3D portfolio scene.',
        evidence: [
          { label: '3D scene control', href: '#hero' },
          { label: 'Portfolio source', href: portfolioSource },
        ],
      },
    ],
  },
]

const tierStyles = {
  Core: 'border-[#34d399]/30 bg-[#34d399]/10 text-[#34d399]',
  'Working knowledge': 'border-[#22d3ee]/30 bg-[#22d3ee]/10 text-[#22d3ee]',
  Exploring: 'border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#f59e0b]',
}

function SkillCard({ category, index, visible }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="eng-card p-5"
    >
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1e293b]">
        <span className="text-base" aria-hidden="true">{category.icon}</span>
        <h3 className="text-xs font-mono text-[#22d3ee]">{category.title}</h3>
      </div>
      <div className="space-y-4">
        {category.skills.map((skill) => (
          <article key={skill.name} className="border-b border-[#1e293b] pb-3 last:border-0 last:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-mono text-[#f1f5f9]">{skill.name}</h4>
              <span className={`rounded border px-1.5 py-0.5 text-[9px] font-mono ${tierStyles[skill.tier]}`}>
                {skill.tier}
              </span>
            </div>
            <p className="mt-1 text-[10px] font-mono leading-relaxed text-[#64748b]">{skill.summary}</p>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
              {skill.evidence.map((item) => {
                const external = item.href.startsWith('http')
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="text-[9px] font-mono text-[#94a3b8] underline decoration-[#334155] underline-offset-2 hover:text-[#22d3ee] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3ee]"
                  >
                    {item.label}{external ? ' ↗' : ' →'}
                  </a>
                )
              })}
            </div>
          </article>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [ref, visible] = useOnScreen(0.05)

  return (
    <section id="skills" className="py-28 bg-[#0a0e17] border-t border-[#1e293b]">
      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-[#64748b] font-mono mb-2 tracking-widest">
            <span className="text-[#22d3ee]">//</span> technical_skills
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#f1f5f9] mb-4 font-mono">
            skills<span className="text-[#22d3ee]">_</span>matrix
          </h2>
          <p className="text-xs text-[#64748b] font-mono mb-6">
            Tiers reflect project use and current study, not percentage self-ratings.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-6 text-[10px] font-mono">
          <span className="rounded border border-[#34d399]/30 bg-[#34d399]/10 px-2 py-1 text-[#34d399]">Core · central to project work</span>
          <span className="rounded border border-[#22d3ee]/30 bg-[#22d3ee]/10 px-2 py-1 text-[#22d3ee]">Working knowledge · applied in a project</span>
          <span className="rounded border border-[#f59e0b]/30 bg-[#f59e0b]/10 px-2 py-1 text-[#f59e0b]">Exploring · active learning</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} visible={visible} />
          ))}
        </div>
      </div>
    </section>
  )
}
