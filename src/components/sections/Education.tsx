import { motion } from "framer-motion"
import { fadeUp } from "@/lib/animations"
import { education, skills } from "@/lib/profile"

export function Education() {
  return (
    <section className="py-32 md:py-44 px-8 md:px-28 border-t border-border/30">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 lg:gap-16">
        <div>
          <motion.p {...fadeUp(0)} className="text-xs tracking-[3px] uppercase text-muted-foreground">
            Education
          </motion.p>
          <motion.h2
            {...fadeUp(0.1)}
            className="text-4xl md:text-5xl font-medium tracking-[-1px] mt-6 leading-[1.1]"
          >
            Where I&rsquo;m <span className="font-serif italic font-normal">learning</span>
          </motion.h2>

          <div className="mt-12 border-l border-border/60">
            {education.map(({ school, degree, period, note }, i) => (
              <motion.div key={school} {...fadeUp(0.1 * i)} className="relative pl-8 pb-10 last:pb-0">
                <span className="absolute left-0 top-1.5 -translate-x-1/2 w-2 h-2 rounded-full bg-foreground" />
                <p className="text-muted-foreground text-xs tracking-[1px]">{period}</p>
                <h3 className="font-semibold text-base mt-2">{school}</h3>
                <p className="text-secondary-foreground text-sm mt-1">{degree}</p>
                <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{note}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <motion.p {...fadeUp(0)} className="text-xs tracking-[3px] uppercase text-muted-foreground">
            Toolbox
          </motion.p>
          <motion.h2
            {...fadeUp(0.1)}
            className="text-4xl md:text-5xl font-medium tracking-[-1px] mt-6 leading-[1.1]"
          >
            What I <span className="font-serif italic font-normal">work</span> with
          </motion.h2>

          <div className="mt-12 divide-y divide-border/40">
            {skills.map(({ name, detail }, i) => (
              <motion.div key={name} {...fadeUp(0.05 * i)} className="py-5 first:pt-0">
                <h3 className="font-semibold text-base">{name}</h3>
                <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">{detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
