import { useEffect, useRef, useState, type MouseEvent } from "react"
import { TextMorph } from "torph/react"

// Same link treatment as HoverLink, but the text is Torph-morph managed.
// The underline lives in styles.css on the glyph spans (ancestor
// text-decoration can't propagate through Torph's nested inline-blocks);
// `inline-block` + `align-baseline!` + `font-kerning: none` pre-match the
// post-mount geometry so the line never shifts when the controller
// segments the SSR text.
//
// Clicking copies the address instead of opening a mail client: the text
// morphs to "copied" for 1s, then back to "copy" (still hovered) or
// "email" (left).
const EMAIL = "contact@bartoszbak.org"

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL)
    return true
  } catch {
    // Fallback for non-secure contexts or denied permission.
    const ta = document.createElement("textarea")
    ta.value = EMAIL
    ta.style.position = "fixed"
    ta.style.opacity = "0"
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand("copy")
    } catch {
      ok = false
    }
    ta.remove()
    return ok
  }
}

export function EmailCopy() {
  const [hovered, setHovered] = useState(false)
  const [copied, setCopied] = useState(false)
  const link = useRef<HTMLAnchorElement>(null)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    }
  }, [])

  const handleClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (!(await copyEmail())) return
    setCopied(true)
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1000)
  }

  const overlapFades = () => {
    if (!document.documentElement.classList.contains("dark")) return

    // Torph creates the glyph animations after onAnimationStart returns.
    queueMicrotask(() => {
      for (const { effect } of link.current?.getAnimations({ subtree: true }) ?? []) {
        if (!(effect instanceof KeyframeEffect)) continue
        const { delay = 0 } = effect.getTiming()
        if (delay <= 0 || !effect.getKeyframes().some((frame) => "opacity" in frame)) continue

        // The entry delay equals the exit fade duration. Use it to crossfade.
        effect.updateTiming({ delay: 0, duration: delay, easing: "ease-out" })
      }
    })
  }

  return (
    <a
      ref={link}
      href={`mailto:${EMAIL}`}
      className="transition-colors duration-100 [--hover-color:#000000] hover:text-(--hover-color) dark:[--hover-color:#ffffff]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
    >
      <TextMorph
        className="email-torph inline-block align-baseline! [font-kerning:none] [font-variant-ligatures:none]"
        onAnimationStart={overlapFades}
      >
        {copied ? "copied" : hovered ? "copy" : "email"}
      </TextMorph>
    </a>
  )
}
