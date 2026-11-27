import type { CSSProperties, PointerEventHandler } from "react"

type HoverLinkProps = {
  text: string
  href: string
  hoverColor: string
  /** Hover color in dark mode; defaults to `hoverColor`. */
  darkHoverColor?: string
  className?: string
  onPointerEnter?: PointerEventHandler<HTMLAnchorElement>
}

export function HoverLink({
  text,
  href,
  hoverColor,
  darkHoverColor = hoverColor,
  className = "",
  onPointerEnter,
}: HoverLinkProps) {
  const isExternal = href.startsWith("http")

  return (
    <a
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={{ "--hover-color": hoverColor, "--hover-color-dark": darkHoverColor } as CSSProperties}
      className={`inline-underline transition-colors duration-100 hover:text-(--hover-color) hover:decoration-(--hover-color) dark:hover:text-(--hover-color-dark) dark:hover:decoration-(--hover-color-dark) ${className}`}
      onPointerEnter={onPointerEnter}
    >
      {text}
    </a>
  )
}
