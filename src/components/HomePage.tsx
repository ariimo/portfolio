import About from './About'
import Club from './Club'
import Footer from './Footer'
import Hero from './Hero'
import Navbar from './Navbar'
import Portfolio from './Portfolio'
import Skills from './Skills'

/** The whole one-page portfolio, shared by / and /nw. */
export default function HomePage({ nw = false }: { nw?: boolean }) {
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
        <Portfolio nw={nw} />
      </main>
      <Footer />
    </div>
  )
}
