import { motion } from "framer-motion"
import { fadeUp } from "@/lib/animations"
import { LaravelMark, NextMark, ReactMark } from "@/components/icons/Tech"

const stack = [
  {
    Mark: ReactMark,
    name: "React",
    description:
      "Interfaces built from small, honest components — state that stays predictable as the app grows.",
  },
  {
    Mark: NextMark,
    name: "Next.js",
    description:
      "Routing, rendering and data fetching handled properly, so pages load fast and rank well.",
  },
  {
    Mark: LaravelMark,
    name: "Laravel",
    description:
      "Expressive PHP back ends: clean data models, REST APIs and auth that hold up in production.",
  },
]

export function Stack() {
  return (
    <section className="relative pt-52 md:pt-64 pb-6 md:pb-9 px-8 md:px-28">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          {...fadeUp(0)}
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] leading-[1.05]"
        >
          Ideas are easy.
          <br />
          <span className="font-serif italic font-normal">Shipping</span> is the work.
        </motion.h2>

        <motion.p {...fadeUp(0.1)} className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6 mb-24">
          I work across the whole stack — from the first component on the screen to the last query in
          the database. These are the tools I reach for.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20">
          {stack.map(({ Mark, name, description }, i) => (
            <motion.div key={name} {...fadeUp(0.1 * i)} className="flex flex-col items-center">
              <Mark className="w-[200px] h-[200px] text-foreground" />
              <h3 className="font-semibold text-base mt-6">{name}</h3>
              <p className="text-muted-foreground text-sm mt-3 max-w-xs leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>

        <motion.p {...fadeUp(0.2)} className="text-muted-foreground text-sm text-center">
          Plus TypeScript, Tailwind CSS, Canva and DaVinci Resolve when the work asks for it.
        </motion.p>
      </div>
    </section>
  )
}
