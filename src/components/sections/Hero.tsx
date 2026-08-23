import { motion } from "framer-motion"
import { fadeUp } from "@/lib/animations"
import { profile } from "@/lib/profile"

const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={HERO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-background/30" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 w-full px-8 md:px-28 pt-28 md:pt-32 pb-20 flex flex-col items-center text-center">
        <motion.div
          {...fadeUp(0)}
          className="liquid-glass rounded-full px-4 py-2 mb-8 flex items-center gap-2.5"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex w-full h-full rounded-full bg-foreground/70 animate-ping" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-foreground" />
          </span>
          <span className="text-muted-foreground text-sm">
            Available for new challenges &middot; {profile.location.split(",")[0]}
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.1)}
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] leading-[1.05] max-w-5xl"
        >
          Mouad <span className="font-serif italic font-normal">Guarraz</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.2)}
          className="mt-6 text-lg max-w-2xl"
          style={{ color: "hsl(var(--hero-subtitle))" }}
        >
          {profile.title}. {profile.bio}
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-foreground text-background rounded-full px-8 py-3 text-xs font-semibold tracking-[1px]"
          >
            VIEW MY WORK
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="liquid-glass rounded-full px-8 py-3 text-xs font-semibold tracking-[1px] text-foreground"
          >
            GET IN TOUCH
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
