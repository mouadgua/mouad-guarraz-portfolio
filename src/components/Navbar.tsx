import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "@/components/icons/Social"
import { LogoMark } from "@/components/Logo"
import { profile } from "@/lib/profile"

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

const socials = [
  { label: "GitHub", Icon: Github, href: profile.github },
  { label: "LinkedIn", Icon: Linkedin, href: profile.linkedin },
  { label: "Email", Icon: Mail, href: `mailto:${profile.email}` },
]

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-8 md:px-28 py-4"
    >
      <nav className="flex items-center gap-8">
        <a href="#home" className="flex items-center gap-2.5 shrink-0">
          <LogoMark />
          <span className="font-bold text-base tracking-tight">{profile.name}</span>
        </a>

        <div className="hidden md:flex items-center gap-3 text-sm">
          {navLinks.map(({ label, href }, i) => (
            <div key={label} className="flex items-center gap-3">
              <a href={href} className="text-muted-foreground hover:text-foreground transition-colors">
                {label}
              </a>
              {i < navLinks.length - 1 && <span className="text-muted-foreground/50">&bull;</span>}
            </div>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2.5">
          {socials.map(({ label, Icon, href }) => (
            <a
              key={label}
              href={href}
              target={/^(mailto|tel):/.test(href) ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={label}
              className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-foreground/80 hover:text-foreground transition-colors"
            >
              <Icon className="w-4 h-4" strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  )
}
