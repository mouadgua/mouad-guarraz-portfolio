import { profile } from "@/lib/profile"

const links = [
  { label: profile.phone, href: `tel:${profile.phoneHref}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: "Email", href: `mailto:${profile.email}` },
]

export function Footer() {
  return (
    <footer className="py-12 px-8 md:px-28 border-t border-border/30">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} {profile.name}. Built in {profile.location.split(",")[0]}.
        </p>
        <div className="flex items-center gap-8">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={/^(mailto|tel):/.test(href) ? undefined : "_blank"}
              rel="noreferrer"
              className="text-muted-foreground text-sm hover:text-foreground transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
