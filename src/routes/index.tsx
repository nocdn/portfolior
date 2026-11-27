import { ArticleHeading } from "@/components/ArticleHeading"
import { EmailCopy } from "@/components/EmailCopy"
import { Explorations, type Exploration } from "@/components/Explorations"
import { HoverLink } from "@/components/HoverLink"
import Link from "@/components/link"
import { LinkText } from "@/components/LinkText"
import { rippleText, type RippleColors } from "@/components/TextRipple"
import { articles } from "@/data/articles"
import { createFileRoute } from "@tanstack/react-router"
import { useEffect, useRef, type PointerEvent } from "react"

const rippleColors = {
  cloudflare: { body: "#FF5F07", heading: "#D94B00", muted: "#FF9A5B" },
  objective: { body: "#E42655", heading: "#B71C43", muted: "#F27698" },
} satisfies Record<string, RippleColors>

const explorations: Exploration[] = [
  {
    src: "/videos/dashboardillustration.webm",
    reverseSrc: "/videos/dashboardillustration-reverse.webm",
    fallbackSrc: "/videos/dashboardillustration.mp4",
    reverseFallbackSrc: "/videos/dashboardillustration-reverse.mp4",
    placeholderSrc: "/videos/dashboardillustration-placeholder.jpg",
    width: 948,
    height: 640,
    title: "Dashboard illustration",
    description: (
      <>
        Added interactivity with the signature glow colour to dashboard&apos;s 404 pages, to make it
        a little less annoying to hit one. Original cloud SVG by{" "}
        <LinkText url="https://x.com/BalintFerenczy" className="text-foreground">
          Bálint Ferenczy
        </LinkText>
      </>
    ),
  },
  {
    src: "/videos/emdashloader.webm",
    reverseSrc: "/videos/emdashloader-reverse.webm",
    fallbackSrc: "/videos/emdashloader.mp4",
    reverseFallbackSrc: "/videos/emdashloader-reverse.mp4",
    placeholderSrc: "/videos/emdashloader-placeholder.jpg",
    width: 688,
    height: 640,
    title: "EmDash loading stepper",
    description: (
      <>
        An upgrade I made to the CMS&apos; playground loading screen, try it live{" "}
        <LinkText url="https://try.emdashcms.com/" className="text-foreground">
          here
        </LinkText>
      </>
    ),
  },
  {
    src: "/videos/reasoningeffort.webm",
    reverseSrc: "/videos/reasoningeffort-reverse.webm",
    fallbackSrc: "/videos/reasoningeffort.mp4",
    reverseFallbackSrc: "/videos/reasoningeffort-reverse.mp4",
    placeholderSrc: "/videos/reasoningeffort-placeholder.jpg",
    width: 758,
    height: 640,
    title: "ChatGPT effort picker",
    description: (
      <>
        Prove that you are worthy to wield higher intelligence, by solving some math problems. Try
        it yourself{" "}
        <LinkText url="/explorations/chatgpt-effort-picker" className="text-foreground">
          here
        </LinkText>
      </>
    ),
  },
  {
    type: "image",
    src: "/images/attach-heart-rate.webp",
    width: 1179,
    height: 1298,
    alt: "An iMessage saying 'I have just had the most stressful day ever.' with a proactive suggestion to attach heart rate data from Health above the keyboard.",
    title: "An unempathetic suggestion",
    description: "What if apple intelligence was even more proactive, if not a little tone-deaf",
  },
]

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://bartoszbak.org" }],
  }),
  component: Home,
})

function Home() {
  const mainRef = useRef<HTMLElement>(null)
  const stopRipples = useRef(new Map<keyof typeof rippleColors, () => void>())

  useEffect(
    () => () => {
      stopRipples.current.forEach((stop) => stop())
      stopRipples.current.clear()
    },
    []
  )

  const handleRipple =
    (key: keyof typeof rippleColors) => (event: PointerEvent<HTMLAnchorElement>) => {
      if (stopRipples.current.has(key) || event.pointerType !== "mouse") return
      const main = mainRef.current
      if (!main) return
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

      let stop: () => void
      stop = rippleText(main, event.clientX, event.clientY, rippleColors[key], () => {
        if (stopRipples.current.get(key) === stop) stopRipples.current.delete(key)
      })
      stopRipples.current.set(key, stop)
    }

  return (
    <div className="font-inter bg-background text-foreground selection-warm relative text-[17px] font-[450] antialiased md:text-[16px]">
      <main
        ref={mainRef}
        className="mx-auto flex w-full max-w-180 flex-col gap-16 px-6 pt-16 pb-24 md:pt-24"
      >
        <div>
          <h1 className="text-[17px] font-medium tracking-tight md:text-[16px]">Bartek Bak</h1>
          <p className="text-muted-foreground">Intern at Cloudflare</p>
        </div>

        <div className="body-copy flex flex-col gap-6">
          <p className="text-paragraph">
            I am currently on the UI platform team at{" "}
            <HoverLink
              text="Cloudflare"
              href="https://www.cloudflare.com"
              hoverColor="#FF5F07"
              onPointerEnter={handleRipple("cloudflare")}
            />
            , where I work on the Dashboard, and the ways that people interact with the products.
            Along with the team, I aim to make it a delightful and thoughtful experience.
          </p>
          <p className="text-paragraph">
            I study computer science at the University of York, and I was previously a software
            development intern at{" "}
            <HoverLink
              text="Objective"
              href="https://objectiveit.com/"
              hoverColor="#E42655"
              onPointerEnter={handleRipple("objective")}
            />
            .
          </p>
          <p className="text-paragraph">
            You can contact me via <EmailCopy />, or{" "}
            <HoverLink
              text="LinkedIn"
              href="https://linkedin.com/in/bartek-bak"
              hoverColor="#0077B5"
            />
            , or find me on{" "}
            <HoverLink
              text="X"
              href="https://x.com/nocdns"
              hoverColor="#000000"
              darkHoverColor="#ffffff"
            />{" "}
            and <HoverLink text="GitHub" href="https://github.com/nocdn" hoverColor="#0FBF3E" />.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-[17px] font-medium tracking-tight md:text-[16px]">Writing</h2>
          <div className="flex flex-col">
            {articles.map((article) => (
              <Link
                key={article.href}
                href={article.href}
                className="hover:bg-muted -mx-4 flex rounded-md px-4 py-3"
              >
                <ArticleHeading
                  title={
                    article.href.includes("otp-api")
                      ? "Turning an old phone into an OTP server"
                      : article.title
                  }
                  date={article.date}
                  href={article.href}
                />
              </Link>
            ))}
            <div className="-mx-4 flex px-4 py-3">
              <ArticleHeading
                title="Fixing the infamous Cloudflare error pages"
                date="Coming soon"
                href="upcoming-cloudflare-error-pages"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-[17px] font-medium tracking-tight md:text-[16px]">Explorations</h2>
            <p className="text-muted-foreground hidden md:block">Random ideas and some work</p>
            <p className="text-muted-foreground md:hidden">Click for context</p>
          </div>
          <div className="flex flex-col items-start gap-6">
            <Explorations items={explorations} />
          </div>
        </div>
      </main>
    </div>
  )
}
