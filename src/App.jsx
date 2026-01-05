import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Approach from './components/Approach'
import Sectors from './components/Sectors'
import Team from './components/Team'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'

function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative bg-blanc">
      <ScrollProgress />
      <Header scrollY={scrollY} />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Approach />
        <Sectors />
        <Team />
        <Testimonials />
        <Location />
        <Contact />
      </main>
      <Footer />
      <BackToTop scrollY={scrollY} />
    </div>
  )
}

export default App
