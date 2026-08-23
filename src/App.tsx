import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/sections/Hero"
import { Stack } from "@/components/sections/Stack"
import { About } from "@/components/sections/About"
import { Work } from "@/components/sections/Work"
import { Projects } from "@/components/sections/Projects"
import { Education } from "@/components/sections/Education"
import { Contact } from "@/components/sections/Contact"
import { Footer } from "@/components/sections/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Stack />
        <About />
        <Work />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
