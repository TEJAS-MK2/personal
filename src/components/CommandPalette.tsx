import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'

type Command = { label: string; detail: string; href: string }
const commands: Command[] = [
  { label: 'Home', detail: 'Back to the introduction', href: '/' },
  { label: 'About', detail: 'The person behind the website', href: '/about' },
  { label: 'Interests', detail: 'Systems, creative web and developer tools', href: '/experiments' },
  { label: 'Writing', detail: 'Technical notes and observations', href: '/writing' },
  { label: 'Uses', detail: 'Tools and technologies', href: '/uses' },
  { label: 'Now', detail: 'Current focus', href: '/now' },
  { label: 'Contact', detail: 'Get in touch', href: '/contact' },
  { label: 'Public profile guide', detail: 'Machine-readable public information', href: '/llms.txt' },
  { label: 'GitHub profile', detail: 'TEJAS-MK2 on GitHub', href: 'https://github.com/TEJAS-MK2' },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const dialogRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const filtered = useMemo(
    () => commands.filter(item => (item.label + ' ' + item.detail).toLowerCase().includes(query.toLowerCase())),
    [query],
  )

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen(value => !value)
      }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setActive(0)
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus())
    return () => {
      window.cancelAnimationFrame(frame)
      triggerRef.current?.focus()
    }
  }, [open])

  const run = (item: Command) => {
    setOpen(false)
    window.location.assign(item.href)
  }

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab') return
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    )
    if (!focusable?.length) {
      event.preventDefault()
      return
    }
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return <>
    <button ref={triggerRef} className="reference-command-trigger" type="button" onClick={() => setOpen(true)}
      aria-haspopup="dialog" aria-expanded={open}>⌕ <span>Find</span></button>
    {open && <div className="reference-command-backdrop" onMouseDown={event => {
      if (event.target === event.currentTarget) setOpen(false)
    }}>
      <section ref={dialogRef} className="reference-command-dialog" role="dialog" aria-modal="true"
        aria-label="Quick navigation" onKeyDown={handleDialogKeyDown}>
        <div className="reference-command-search">
          <span aria-hidden="true">⌕</span>
          <input ref={inputRef} value={query} onChange={event => { setQuery(event.target.value); setActive(0) }}
            onKeyDown={event => {
              if (event.key === 'ArrowDown') { event.preventDefault(); setActive(value => Math.min(value + 1, filtered.length - 1)) }
              if (event.key === 'ArrowUp') { event.preventDefault(); setActive(value => Math.max(0, value - 1)) }
              if (event.key === 'Enter' && filtered[active]) { event.preventDefault(); run(filtered[active]) }
            }}
            placeholder="Search pages…" aria-label="Search pages" />
          <kbd>ESC</kbd>
        </div>
        <p className="reference-command-label">GO TO</p>
        <div className="reference-command-list">
          {filtered.length ? filtered.map((item, index) => <button type="button" key={item.href}
            className={index === active ? 'reference-command-item active' : 'reference-command-item'}
            onMouseEnter={() => setActive(index)} onClick={() => run(item)}>
            <span><strong>{item.label}</strong><small>{item.detail}</small></span><span aria-hidden="true">↗</span>
          </button>) : <p className="reference-command-empty">Nothing found.</p>}
        </div>
        <div className="reference-command-hints"><span>↑↓ MOVE</span><span>↵ OPEN</span><span>ESC CLOSE</span></div>
      </section>
    </div>}
  </>
}
