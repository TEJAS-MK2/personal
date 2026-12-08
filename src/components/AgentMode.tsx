import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

export function AgentMode() {
  const [open, setOpen] = useState(false)
  const [guide, setGuide] = useState('Loading public profile…')
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const controller = new AbortController()
    fetch('/llms.txt', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Unavailable')
        return response.text()
      })
      .then(text => setGuide(text))
      .catch(error => {
        if (error instanceof Error && error.name === 'AbortError') return
        setGuide('The public profile guide is temporarily unavailable. You can still open /llms.txt directly.')
      })
    const frame = window.requestAnimationFrame(() => {
      dialogRef.current?.querySelector<HTMLElement>('button')?.focus()
    })
    return () => {
      controller.abort()
      window.cancelAnimationFrame(frame)
      triggerRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    const close = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  const trapFocus = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab') return
    const items = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    )
    if (!items?.length) { event.preventDefault(); return }
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }

  return <>
    <button ref={triggerRef} className="reference-agent-trigger" type="button" onClick={() => setOpen(true)}
      aria-haspopup="dialog" aria-expanded={open}><span className="reference-agent-dot" /> Agent mode</button>
    {open && <div className="reference-agent-overlay" onMouseDown={event => {
      if (event.target === event.currentTarget) setOpen(false)
    }}>
      <section ref={dialogRef} className="reference-agent-view" role="dialog" aria-modal="true"
        aria-labelledby="agent-title" onKeyDown={trapFocus}>
        <div className="reference-agent-top"><span>PUBLIC PROFILE / READ ONLY</span>
          <button type="button" onClick={() => setOpen(false)}>Back to site ↗</button>
        </div>
        <p className="reference-agent-kicker">AGENT MODE · PUBLIC INFORMATION ONLY</p>
        <h2 id="agent-title">A little context<br /><em>about Pijush.</em></h2>
        <p className="reference-agent-note">This is the public information guide for the site. It contains no private repositories, credentials or private activity.</p>
        <pre className="reference-agent-content">{guide}</pre>
        <div className="reference-agent-links"><a href="/llms.txt">Open llms.txt ↗</a>
          <a href="/profile.json">Structured profile ↗</a>
          <a href="https://github.com/TEJAS-MK2" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </section>
    </div>}
  </>
}
