import { useEffect, useState, type RefObject } from "react"

/**
 * Phones only: true while a round floating button would sit on a box or button of a page form, or
 * while the visitor is typing. A phone has no side margin for the button to stand in, so it steps
 * aside instead (UI check 2026-12-29, #4). From 768 px up the buttons stand clear of the forms by
 * their own position, and this always answers false.
 *
 * The caller hides the button with "invisible", never display:none - its place must stay measurable.
 */
export function useOverForm(button: RefObject<HTMLElement | null>, active = true): boolean {
  const [over, setOver] = useState(false)

  useEffect(() => {
    if (!active) return
    let frame = 0
    let late = 0
    const read = () => {
      frame = 0
      const b = button.current?.getBoundingClientRect()
      if (!b || b.width === 0 || window.innerWidth >= 768) return setOver(false)
      const typing = !!document.activeElement?.matches("input, select, textarea")
      const covers = Array.from(document.querySelectorAll("form input[name=source_page]")).some((field) => {
        const form = field.closest("form")
        // The popup covers the floating buttons, so a form inside it does not count.
        if (!form || form.closest("[role=dialog]")) return false
        return Array.from(form.querySelectorAll<HTMLElement>("input:not([type=hidden]), select, textarea, button")).some((el) => {
          const r = el.getBoundingClientRect()
          return r.width > 1 && el.tabIndex >= 0 && r.right > b.left - 4 && r.left < b.right && r.top < b.bottom + 6 && r.bottom > b.top - 6
        })
      })
      setOver(typing || covers)
    }
    // Once at the next frame, and once more when everything stands still: the "Call | WhatsApp" bar comes
    // in after the scroll and pushes the buttons up (300 ms), on to a field they were clear of before.
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read)
      window.clearTimeout(late)
      late = window.setTimeout(read, 400)
    }
    schedule()
    // Two moments come without any scrolling: the bar goes away and the WhatsApp button returns in its
    // place, and a form turns into its short "Opening WhatsApp..." card. Both change a size.
    const sizes = new ResizeObserver(schedule)
    if (button.current) sizes.observe(button.current)
    sizes.observe(document.body)
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    document.addEventListener("focusin", schedule)
    document.addEventListener("focusout", schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(late)
      sizes.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      document.removeEventListener("focusin", schedule)
      document.removeEventListener("focusout", schedule)
    }
  }, [button, active])

  return over
}
