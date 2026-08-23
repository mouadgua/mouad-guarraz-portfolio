import { motion } from "framer-motion"
import { fadeUp } from "@/lib/animations"

const WORK_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4"

const services = [
  {
    title: "Web Apps",
    description: "Full products end to end — React or Next.js on the front, Laravel behind it.",
  },
  {
    title: "APIs & Data",
    description: "REST endpoints, relational schemas and auth designed to stay easy to extend.",
  },
  {
    title: "Interfaces",
    description: "Layouts, motion and detail work that make a product feel considered, not decorated.",
  },
  {
    title: "Content",
    description: "Visuals and video with Canva and DaVinci Resolve when the product needs a voice.",
  },
]

export function Work() {
  return (
    <section id="work" className="py-32 md:py-44 px-8 md:px-28 border-t border-border/30">
      <div className="max-w-6xl mx-auto">
        <motion.p
          {...fadeUp(0)}
          className="text-xs tracking-[3px] uppercase text-muted-foreground text-center"
        >
          What I do
        </motion.p>

        <motion.h2
          {...fadeUp(0.1)}
          className="text-4xl md:text-6xl font-medium tracking-[-1px] text-center mt-6 leading-[1.1]"
        >
          One developer, the <span className="font-serif italic font-normal">whole</span> stack
        </motion.h2>

        <motion.div {...fadeUp(0.2)} className="mt-16">
          <video
            className="w-full rounded-2xl aspect-[3/1] object-cover"
            src={WORK_VIDEO}
            autoPlay
            loop
            muted
            playsInline
          />
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 mt-16">
          {services.map(({ title, description }, i) => (
            <motion.div key={title} {...fadeUp(0.1 * i)}>
              <h3 className="font-semibold text-base">{title}</h3>
              <p className="text-muted-foreground text-sm mt-3 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
