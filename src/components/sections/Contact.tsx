import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import Hls from "hls.js"
import { LogoMark } from "@/components/Logo"
import { fadeUp } from "@/lib/animations"
import { profile } from "@/lib/profile"

const HLS_SRC = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"

export function Contact() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (Hls.isSupported()) {
      const hls = new Hls()
      hls.loadSource(HLS_SRC)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        void video.play().catch(() => {})
      })
      return () => hls.destroy()
    }

    // Native HLS (Safari)
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_SRC
      const onLoaded = () => void video.play().catch(() => {})
      video.addEventListener("loadedmetadata", onLoaded)
      return () => video.removeEventListener("loadedmetadata", onLoaded)
    }
  }, [])

  return (
    <section
      id="contact"
      className="relative py-32 md:py-44 px-8 md:px-28 border-t border-border/30 overflow-hidden"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-background/70 z-[1]" />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
        <motion.div {...fadeUp(0)}>
          <LogoMark outerClassName="w-10 h-10" innerClassName="w-5 h-5" />
        </motion.div>

        <motion.h2
          {...fadeUp(0.1)}
          className="text-4xl md:text-6xl font-medium tracking-[-1px] mt-8 leading-[1.1]"
        >
          Let&rsquo;s build something <span className="font-serif italic font-normal">together</span>
        </motion.h2>

        <motion.p {...fadeUp(0.2)} className="text-muted-foreground text-lg mt-6 max-w-xl">
          Open to internships, freelance work and junior full stack roles — in {profile.location.split(",")[0]}{" "}
          or remote. The fastest way to reach me is email.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <motion.a
            href={`mailto:${profile.email}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-foreground text-background rounded-lg px-8 py-3.5 text-sm font-semibold"
          >
            {profile.email}
          </motion.a>
          <motion.a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="liquid-glass rounded-lg px-8 py-3.5 text-sm font-semibold text-foreground"
          >
            LinkedIn
          </motion.a>
        </motion.div>

        <motion.a
          {...fadeUp(0.4)}
          href={`tel:${profile.phoneHref}`}
          className="mt-8 text-muted-foreground text-sm hover:text-foreground transition-colors"
        >
          Or call me &mdash; {profile.phone}
        </motion.a>
      </div>
    </section>
  )
}
