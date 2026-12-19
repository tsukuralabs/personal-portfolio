import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  const [isEnabled, setIsEnabled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [cursorLabel, setCursorLabel] = useState<string | null>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)')
    const updateEnabled = () => setIsEnabled(mediaQuery.matches)
    updateEnabled()

    mediaQuery.addEventListener('change', updateEnabled)
    return () => mediaQuery.removeEventListener('change', updateEnabled)
  }, [])

  useEffect(() => {
    if (!isEnabled) {
      document.documentElement.classList.remove('custom-cursor-active')
      return
    }

    document.documentElement.classList.add('custom-cursor-active')

    const mouse = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let rafId = 0

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
      setIsVisible(true)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
      }

      const target = event.target as HTMLElement | null
      const labelEl = target?.closest<HTMLElement>('[data-cursor]')
      const interactiveEl = target?.closest('a, button, [role="button"]')

      setCursorLabel(labelEl?.dataset.cursor ?? null)
      setIsHovering(Boolean(labelEl || interactiveEl))
    }

    const handleMouseDown = () => setIsPressed(true)
    const handleMouseUp = () => setIsPressed(false)
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    const animateRing = () => {
      ring.x += (mouse.x - ring.x) * 0.16
      ring.y += (mouse.y - ring.y) * 0.16

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`
      }

      rafId = window.requestAnimationFrame(animateRing)
    }

    rafId = window.requestAnimationFrame(animateRing)

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.cancelAnimationFrame(rafId)
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [isEnabled])

  if (!isEnabled) return null

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Trailing Orbital Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-300 ease-out ${
            cursorLabel
              ? 'h-16 w-16 border-[#7bc9a4]/70 bg-[#080d0a]/85 shadow-[0_0_24px_rgba(123,201,164,0.2)] backdrop-blur-sm'
              : isHovering
                ? 'h-11 w-11 border-[#7bc9a4]/75 bg-[#7bc9a4]/10'
                : 'h-8 w-8 border-white/35 bg-transparent'
          } ${isPressed ? 'scale-75' : 'scale-100'}`}
        >
          {cursorLabel ? (
            <span className="text-[9px] font-medium tracking-[0.18em] text-[#a8e2c5] uppercase">
              {cursorLabel}
            </span>
          ) : (
            <span
              className={`h-full w-full rounded-full border border-dashed border-[#7bc9a4]/30 transition-opacity duration-300 ${
                isHovering ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>
      </div>

      {/* Precision Star Core */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`relative flex items-center justify-center transition-transform duration-150 ${
            cursorLabel
              ? 'scale-0 opacity-0'
              : isPressed
                ? 'scale-150'
                : isHovering
                  ? 'scale-75'
                  : 'scale-100'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#7bc9a4] shadow-[0_0_10px_2px_rgba(123,201,164,0.75)]" />
          <span className="absolute h-3 w-[1px] bg-white/35" />
          <span className="absolute h-[1px] w-3 bg-white/35" />
        </div>
      </div>
    </div>
  )
}
