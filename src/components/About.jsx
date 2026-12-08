import { useState } from 'react'
import useOnScreen from '../hooks/useOnScreen'
import { motion } from 'framer-motion'

const focusAreas = [
  { label: 'Embedded systems', desc: 'ESP32-S3 firmware in C++ and MicroPython', href: '#project-calculator' },
  { label: 'OS and memory safety', desc: 'NoMMU design and software-defined memory checks', href: '#project-rucyd-os' },
  { label: 'Audio DSP', desc: 'ESP32-S3 guitar multi-effect, currently in R&D', href: '#project-guitar-effects' },
  { label: 'Systems learning', desc: 'Rust, assembly, and CPU architecture', href: '#learning' },
]

// Set to a local public/ image path when a portrait is available.
const portraitSrc = null

export default function About() {
  const [ref, visible] = useOnScreen(0.1)
  const [portraitFailed, setPortraitFailed] = useState(false)

  return (
    <section id="about" className="py-28 bg-[#080c14] border-t border-[#1e293b]">
      <div ref={ref} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-[#64748b] font-mono mb-2 tracking-widest">
            <span className="text-[#3b82f6]">//</span> personal_profile
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#f1f5f9] mb-12 font-mono">
            about<span className="text-[#3b82f6]">_</span>me
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-3 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="eng-card p-6"
            >
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1e293b]">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#34d399]" />
                </div>
                <span className="text-xs text-[#475569] font-mono ml-2">about.md — profile</span>
                <span className="ml-auto text-[9px] font-mono text-[#475569]">~2 min read</span>
              </div>

              <div className="space-y-3 text-sm text-[#94a3b8] font-mono leading-relaxed">
                <p>
                  <span className="text-[#64748b]">$</span>{' '}
                  <span className="text-[#22d3ee]">cat</span> bio.txt
                </p>
                <p className="text-xs text-[#64748b]">───</p>
                <p>
                  I'm Gust, a Grade 10 student in Thailand interested in computer engineering,
                  especially the boundary between software and hardware.
                </p>
                <p>
                  I learn by building: firmware for the ESP32-S3, a C++ and MicroPython calculator,
                  and Rucyd OS, a small Linux-style NoMMU framework. That work has me exploring
                  how operating systems and software-defined memory checks behave on constrained hardware.
                </p>
                <p>
                  I'm also developing an ESP32-S3 guitar multi-effect, currently in R&D, while
                  studying Rust, assembly, CPU architecture, and compiler design.
                </p>
                <p>
                  My long-term goals are POSN Computer, SAT 1600, TOEFL 110+, and studying
                  Computer Engineering at MIT.
                </p>
                <p className="text-xs text-[#64748b]">───</p>
                <p className="text-xs text-[#475569]">
                  <span className="text-[#34d399]">✔</span> profile loaded —{' '}
                  <span className="text-[#64748b]">status: building</span>
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="eng-card p-6"
            >
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1e293b]">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#34d399]" />
                </div>
                <span className="text-xs text-[#475569] font-mono ml-2">focus_areas.txt — project-backed</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {focusAreas.map((area) => (
                  <a key={area.label} href={area.href} className="block p-3 border border-[#1e293b] rounded-md hover:border-[#3b82f6]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3ee] transition-colors">
                    <p className="text-xs font-mono text-[#3b82f6] mb-0.5">{'> '}{area.label}</p>
                    <p className="text-[11px] font-mono text-[#64748b]">{area.desc}</p>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="eng-card p-6"
            >
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1e293b]">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#34d399]" />
                </div>
                <span className="text-xs text-[#475569] font-mono ml-2">project_evidence</span>
              </div>

              <div className="space-y-3 font-mono">
                <div className="border-l-2 border-[#22d3ee] pl-3">
                  <p className="text-xs text-[#f1f5f9]">C++ · C · MicroPython</p>
                  <p className="text-[10px] text-[#64748b]">Calculator firmware and NoMMU OS work</p>
                </div>
                <div className="border-l-2 border-[#3b82f6] pl-3">
                  <p className="text-xs text-[#f1f5f9]">ESP32-S3 · I2S · DSP</p>
                  <p className="text-[10px] text-[#64748b]">Embedded projects, with the audio build in R&D</p>
                </div>
                <div className="border-l-2 border-[#f59e0b] pl-3">
                  <p className="text-xs text-[#f1f5f9]">Rust · assembly · CPU architecture</p>
                  <p className="text-[10px] text-[#64748b]">Current learning topics</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="eng-card p-6 text-center"
            >
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1e293b] justify-center">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#34d399]" />
                </div>
                <span className="text-xs text-[#475569] font-mono ml-2">portrait</span>
              </div>
              <div className="relative w-40 h-40 mx-auto mb-3 overflow-hidden rounded-lg border border-[#334155] bg-gradient-to-br from-[#0f172a] via-[#111c31] to-[#080c14]">
                {portraitSrc && !portraitFailed ? (
                  <img
                    src={portraitSrc}
                    alt="Portrait of Gust"
                    loading="lazy"
                    decoding="async"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div role="img" aria-label="Portrait placeholder" className="flex h-full flex-col items-center justify-center gap-2 text-[#64748b]">
                    <svg aria-hidden="true" className="h-14 w-14 text-[#3b82f6]/60" viewBox="0 0 64 64" fill="none">
                      <circle cx="32" cy="22" r="11" stroke="currentColor" strokeWidth="2" />
                      <path d="M12 56c1.8-11.2 9-17 20-17s18.2 5.8 20 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span className="text-[9px] font-mono tracking-widest">PORTRAIT</span>
                  </div>
                )}
              </div>
              <p className="text-xs font-mono text-[#f1f5f9]">9vxt "Gust"</p>
              <p className="text-[10px] font-mono text-[#64748b]">Grade 10 · Computer Engineering · Thailand</p>
              <div className="flex justify-center gap-3 mt-3 pt-3 border-t border-[#1e293b]">
                <span className="text-[10px] text-[#475569] font-mono">C++</span>
                <span className="text-[10px] text-[#475569] font-mono">C</span>
                <span className="text-[10px] text-[#475569] font-mono">MicroPython</span>
                <span className="text-[10px] text-[#475569] font-mono">ESP32-S3</span>
                <span className="text-[10px] text-[#475569] font-mono">Rust</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
