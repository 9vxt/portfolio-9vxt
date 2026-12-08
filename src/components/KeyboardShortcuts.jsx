import { useState, useEffect, useRef } from 'react'

const shortcuts = [
  ['g + h', 'Go to Hero'],
  ['g + a', 'Go to About'],
  ['g + s', 'Go to Skills'],
  ['g + l', 'Go to Learning'],
  ['g + p', 'Go to Projects'],
  ['g + c', 'Go to Contact'],
  ['?', 'Toggle this menu'],
  ['Esc', 'Close overlay'],
]

export default function KeyboardShortcuts() {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)

  const openDialog = (trigger) => {
    previousFocusRef.current = trigger
    setOpen(true)
  }

  useEffect(() => {
    const handler = (e) => {
      if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        setOpen((current) => {
          if (!current) previousFocusRef.current = document.activeElement
          return !current
        })
      } else if (e.key === 'Escape') {
        setOpen(false)
      } else if (open && e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open])

  useEffect(() => {
    if (open) closeButtonRef.current?.focus()
    else previousFocusRef.current?.focus?.()
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={(event) => openDialog(event.currentTarget)}
        aria-label="Show keyboard shortcuts"
        aria-haspopup="dialog"
        className="fixed bottom-3 left-[112px] z-[999] flex items-center gap-1 px-2 py-1 rounded text-[10px] font-mono text-[#94a3b8] hover:text-[#22d3ee] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3ee]"
        style={{ background: 'rgba(8,12,20,0.85)', border: '1px solid rgba(30,41,59,0.8)', backdropFilter: 'blur(4px)' }}
      >
        keys ?
      </button>
      {open && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="shortcuts-title" className="relative bg-[#0f172a] border border-[#1e293b] rounded-lg p-6 max-w-sm w-full mx-4" onClick={e => e.stopPropagation()} style={{ boxShadow: '0 0 30px rgba(59,130,246,0.1)' }}>
            <div className="flex items-center justify-between mb-4">
              <p id="shortcuts-title" className="text-[10px] font-mono text-[#64748b] tracking-widest">keyboard shortcuts</p>
              <button ref={closeButtonRef} type="button" onClick={() => setOpen(false)} className="px-2 py-1 text-[10px] font-mono text-[#94a3b8] border border-[#334155] rounded hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3ee]">
                Close
              </button>
            </div>
            <div className="space-y-2">
              {shortcuts.map(([key, desc]) => (
                <div key={key} className="flex items-center gap-3 font-mono text-xs">
                  <kbd className="px-2 py-0.5 rounded bg-[#1e293b] text-[#3b82f6] text-[10px] border border-[#334155]">{key}</kbd>
                  <span className="text-[#94a3b8]">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
