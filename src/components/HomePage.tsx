import About from './About'
import Club from './Club'
import Footer from './Footer'
import Hero from './Hero'
import Navbar from './Navbar'
import Portfolio from './Portfolio'
import Skills from './Skills'
import type { Project } from '../portfolio'

type Props = {
  /** Show the captioned selection used by the direct-link pages. */
  nw?: boolean
  /** Projects to list instead of the default ones for this page. */
  projects?: Project[]
}

/** The whole one-page portfolio, shared by /, /nw and /nws. */
export default function HomePage({ nw = false, projects }: Props) {
  return (
    <div className="page">
      <Navbar />
      <main>
        <Hero />
        <Club />
        <div className="vignette">
          <About />
          <Skills />
        </div>
        <Portfolio nw={nw} projects={projects} />
      </main>
      <Footer />
    </div>
  )
}
