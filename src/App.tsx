import { MotionConfig } from 'motion/react'
import About from './components/About'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Sidebar from './components/Sidebar'
import Skills from './components/Skills'
import Spotlight from './components/Spotlight'

// The whole page, top to bottom:
// 1. Hero: full width, the first screen.
// 2. Two columns on large screens: Sidebar (sticky) on the left, sections on the right.
//    On phones it's one column and the sidebar is hidden.
export default function App() {
  return (
    // reducedMotion="user": if the visitor's system asks for less motion, animations are skipped.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-lime focus:px-4 focus:py-2 focus:text-on-lime"
      >
        Skip to content
      </a>
      <Spotlight />
      <Hero />
      <div className="relative z-10 mx-auto max-w-screen-xl px-6 md:px-12 lg:flex lg:justify-between lg:gap-4 lg:px-24">
        <Sidebar />
        <main id="main" className="pt-8 lg:w-[54%] lg:py-24">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Achievements />
          <Contact />
          <Footer />
        </main>
      </div>
    </MotionConfig>
  )
}
