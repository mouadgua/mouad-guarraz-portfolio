import { motion } from "framer-motion"
import { ArrowUpRight } from "@/components/icons/Social"
import { fadeUp } from "@/lib/animations"
import { projects } from "../../../projects"

export function Projects() {
  return (
    <section id="projects" className="py-32 md:py-44 px-8 md:px-28 border-t border-border/30">
      <div className="max-w-6xl mx-auto">
        <motion.p
          {...fadeUp(0)}
          className="text-xs tracking-[3px] uppercase text-muted-foreground text-center"
        >
          Selected work
        </motion.p>

        <motion.h2
          {...fadeUp(0.1)}
          className="text-4xl md:text-6xl font-medium tracking-[-1px] text-center mt-6 leading-[1.1]"
        >
          Things I've <span className="font-serif italic font-normal">built</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {projects.map(({ slug, name, url, category, summary, accent, initials }, i) => (
            <motion.a
              key={slug}
              href={url}
              target="_blank"
              rel="noreferrer"
              {...fadeUp(0.1 * i)}
              whileHover={{ y: -4 }}
              className="liquid-glass rounded-2xl p-8 flex flex-col min-h-[320px] group"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-muted-foreground text-xs tracking-[2px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>

              <span
                aria-hidden="true"
                className="mt-7 mb-5 flex size-12 items-center justify-center rounded-xl border text-lg font-semibold"
                style={{
                  color: accent,
                  borderColor: `${accent}40`,
                  backgroundColor: `${accent}12`,
                }}
              >
                {initials}
              </span>

              <p className="text-xs tracking-[1.5px] uppercase text-muted-foreground">{category}</p>
              <h3 className="font-semibold text-xl mt-2">{name}</h3>
              <p className="text-muted-foreground text-sm mt-3 leading-relaxed">{summary}</p>

              <div className="flex items-center gap-2 mt-auto pt-8 text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                <span>View project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
