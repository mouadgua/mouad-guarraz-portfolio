import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement>

const base = {
  viewBox: "0 0 120 120",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
}

/** React — the orbiting atom. */
export function ReactMark(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="60" cy="60" r="8" fill="currentColor" stroke="none" />
      <ellipse cx="60" cy="60" rx="46" ry="17" />
      <ellipse cx="60" cy="60" rx="46" ry="17" transform="rotate(60 60 60)" />
      <ellipse cx="60" cy="60" rx="46" ry="17" transform="rotate(120 60 60)" />
    </svg>
  )
}

/** Next.js — the circled N with its trailing diagonal. */
export function NextMark(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="60" cy="60" r="46" />
      <path d="M44 80V42l38 46" />
      <path d="M76 42v22" />
    </svg>
  )
}

/** Laravel — the folded angular monogram. */
export function LaravelMark(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M18 34v52l34 18 34-18V70L52 52 18 34z" />
      <path d="M52 52l34-18 16 9v17l-16 10" />
      <path d="M52 104V70" />
      <path d="M18 34l34 18" />
    </svg>
  )
}
