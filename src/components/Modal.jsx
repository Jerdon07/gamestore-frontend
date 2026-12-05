import { useEffect, useRef } from 'react'

// Native <dialog>: showModal() provides the focus trap, inert background and Escape.
export default function Modal({ label, busy, onClose, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault()
        if (!busy) onClose()
      }}
      // The browser can force-close on a repeated Escape. The close event is async,
      // so ignore the stale one from StrictMode's effect re-run.
      onClose={() => { if (!ref.current?.open) onClose() }}
    >
      {children}
    </dialog>
  )
}
