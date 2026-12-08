import { Suspense, useState } from 'react'

export default function DemoLauncher({ id, title, description, Demo }) {
  const [launched, setLaunched] = useState(false)

  return (
    <section
      id={id}
      className={`${launched ? '' : 'py-24 bg-[#080c14] border-t border-[#1e293b]'} scroll-mt-14`}
    >
      {launched ? (
        <Suspense fallback={
          <div className="py-24 text-center font-mono text-xs text-[#64748b]" role="status">
            Loading {title}…
          </div>
        }>
          <Demo />
        </Suspense>
      ) : (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-[#64748b] font-mono mb-2 tracking-widest">
            <span className="text-[#22d3ee]">//</span> interactive_demo
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#f1f5f9] mb-3 font-mono">{title}</h2>
          <p className="text-xs font-mono text-[#64748b] mb-6">{description}</p>
          <button
            type="button"
            onClick={() => setLaunched(true)}
            className="px-4 py-2 bg-[#3b82f6] text-[#080c14] text-xs font-mono font-semibold rounded hover:bg-[#2563eb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3ee] transition-colors"
          >
            Launch Demo
          </button>
        </div>
      )}
    </section>
  )
}
