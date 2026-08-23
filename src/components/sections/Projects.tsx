import { motion } from "framer-motion"
import { ArrowUpRight } from "@/components/icons/Social"
import { fadeUp } from "@/lib/animations"

/**
 * TODO: replace these three placeholders with real projects.
 * Keep the shape: title, description, stack tags, and a link (use "#" while
 * a project has no public URL — the card hides its arrow automatically).
 */
const projects = [
  {
    title: "Project One",
    description:
      "A short, concrete description of what you built, who it was for, and the problem it solved.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    href: "#",
  },
  {
    title: "Project Two",
    description:
      "Say what was hard about it — the data model, the realtime part, the deadline — and how you handled it.",
    stack: ["Laravel", "MySQL", "REST API"],
    href: "#",
  },
  {
    title: "Project Three",
    description:
      "Close with impact: users served, hours saved, or what you learned that you now do differently.",
    stack: ["React", "Vite", "Framer Motion"],
    href: "#",
  },
]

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
          {projects.map(({ title, description, stack, href }, i) => (
            <motion.a
              key={title}
              href={href}
              {...fadeUp(0.1 * i)}
              whileHover={{ y: -4 }}
              className="liquid-glass rounded-2xl p-8 flex flex-col min-h-[280px] group"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-muted-foreground text-xs tracking-[2px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {href !== "#" && (
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                )}
              </div>

              <h3 className="font-semibold text-xl mt-6">{title}</h3>
              <p className="text-muted-foreground text-sm mt-3 leading-relaxed">{description}</p>

              <div className="flex flex-wrap gap-2 mt-auto pt-8">
                {stack.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-secondary-foreground bg-secondary rounded-full px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
