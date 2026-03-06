import { useEffect, useRef } from 'react'

export default function Lightbox({ src, alt, onClose }) {
  const closeButtonRef = useRef(null)
  const onCloseRef = useRef(onClose)

  // Keep the ref current without triggering effect re-runs
  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    // Focus the close button on mount
    closeButtonRef.current?.focus()

    // Lock scroll
    document.body.style.overflow = 'hidden'

    // Escape key handler using stable ref
    const handleKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', handleKey)

    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, []) // empty deps — stable via ref

  // Focus trap: keep Tab/Shift+Tab inside the dialog
  const handleKeyDown = (e) => {
    if (e.key !== 'Tab') return
    // Only focusable element is the close button, so just prevent escape
    e.preventDefault()
    closeButtonRef.current?.focus()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
      className="fixed inset-0 z-[100] bg-brown/90 flex items-center justify-center p-4"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={closeButtonRef}
        className="absolute top-6 right-6 text-cream text-3xl font-light hover:text-terracotta transition-colors"
        onClick={(e) => { e.stopPropagation(); onClose() }}
        aria-label="Close lightbox"
      >
        &times;
      </button>
      <img
        src={src}
        alt={alt}
        className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  )
}
