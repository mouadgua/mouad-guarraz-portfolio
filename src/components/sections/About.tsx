import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"

const ABOUT_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4"

const PARAGRAPH_ONE =
  "I'm a full stack developer in Rabat who turns ideas into web apps that feel fast, read clearly, and are built to last — from the first component to the last query."

const PARAGRAPH_TWO =
  "Right now I'm finishing my diploma at the Cité des Métiers et des Compétences, where I also serve as Student Ambassador — sharing what I learn while I build."

const HIGHLIGHTED = new Set(["fast", "clearly", "last"])

type WordProps = {
  word: string
  progress: MotionValue<number>
  range: [number, number]
  highlighted: boolean
}

function Word({ word, progress, range, highlighted }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <span className="inline-block mr-[0.25em]">
      <motion.span
        style={{
          opacity,
          color: highlighted ? "hsl(var(--foreground))" : "hsl(var(--hero-subtitle))",
        }}
      >
        {word}
      </motion.span>
    </span>
  )
}

type ParagraphProps = {
  text: string
  progress: MotionValue<number>
  start: number
  end: number
  className: string
  highlight?: boolean
}

function Paragraph({ text, progress, start, end, className, highlight = false }: ParagraphProps) {
  const words = text.split(" ")
  const step = (end - start) / words.length
  return (
    <p className={className}>
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          word={word}
          progress={progress}
          range={[start + i * step, start + (i + 1) * step]}
          highlighted={highlight && HIGHLIGHTED.has(word.replace(/[^a-zA-Z']/g, ""))}
        />
      ))}
    </p>
  )
}

export function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.4"],
  })

  return (
    <section id="about" className="pt-0 pb-32 md:pb-44 px-8 md:px-28">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <video
          className="w-full max-w-[800px] aspect-square object-cover"
          src={ABOUT_VIDEO}
          width={800}
          height={800}
          autoPlay
          loop
          muted
          playsInline
        />

        <div ref={containerRef} className="mt-16 md:mt-20 text-center">
          <Paragraph
            text={PARAGRAPH_ONE}
            progress={scrollYProgress}
            start={0}
            end={0.6}
            highlight
            className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] leading-[1.25]"
          />
          <Paragraph
            text={PARAGRAPH_TWO}
            progress={scrollYProgress}
            start={0.55}
            end={1}
            className="text-xl md:text-2xl lg:text-3xl font-medium mt-10 leading-[1.35]"
          />
        </div>
      </div>
    </section>
  )
}
