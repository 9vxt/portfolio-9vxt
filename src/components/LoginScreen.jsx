import { useEffect, useRef } from 'react'

export default function LoginScreen({ onLogin, focusMode }) {
  const enterButtonRef = useRef(null)

  useEffect(() => {
    enterButtonRef.current?.focus()
    const handler = (e) => {
      if (e.key === 'Tab') {
        e.preventDefault()
        enterButtonRef.current?.focus()
        return
      }
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault()
        onLogin()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onLogin])

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="login-title" className={`fixed inset-0 z-[9998] flex items-center justify-center bg-[#080c14] ${focusMode ? 'focus-mode' : ''}`}>
      <div className="relative z-10 text-center">
        <div className="mb-6">
          <pre className="text-[#3b82f6] text-[8px] sm:text-[10px] leading-tight font-mono whitespace-pre">
{`░█████████                                          ░██ 
░██     ░██                                         ░██ 
░██     ░██ ░██    ░██  ░███████  ░██    ░██  ░████████ 
░█████████  ░██    ░██ ░██    ░██ ░██    ░██ ░██    ░██ 
░██   ░██   ░██    ░██ ░██        ░██    ░██ ░██    ░██ 
░██    ░██  ░██   ░███ ░██    ░██ ░██   ░███ ░██   ░███ 
░██     ░██  ░█████░██  ░███████   ░█████░██  ░█████░██ 
                                         ░██            
                                   ░███████             
                                                        `}
          </pre>
        </div>
        <div className="eng-card px-8 py-6 inline-block">
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#1e293b]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#34d399] animate-pulse" />
            <span id="login-title" className="text-[10px] font-mono text-[#64748b]">optional portfolio intro</span>
          </div>
          <div className="font-mono text-left">
            <p className="text-[#94a3b8] text-xs">No login required. Continue to the portfolio.</p>
          </div>
        </div>
        <p className="text-[10px] font-mono text-[#475569] mt-4">
          Press <kbd className="px-1.5 py-0.5 rounded bg-[#1e293b] text-[#3b82f6] border border-[#334155] text-[9px]">Enter</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-[#1e293b] text-[#3b82f6] border border-[#334155] text-[9px]">Esc</kbd>
          <button ref={enterButtonRef} type="button" onClick={onLogin} className="ml-2 px-3 py-2 bg-[#3b82f6] text-[#080c14] text-xs font-mono font-semibold rounded hover:bg-[#2563eb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3ee] transition-colors">Enter Portfolio</button>
        </p>
      </div>
    </div>
  )
}
