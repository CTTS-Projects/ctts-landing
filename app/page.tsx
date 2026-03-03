import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Business from './components/Business'
import Goals from './components/Goals'
import Stats from './components/Stats'
import Footer from './components/Footer'

import NoiseBackground from './components/NoiseBackground'

const page = () => {
  return (
    <main className='relative min-h-screen selection:bg-primary/30'>
      <NoiseBackground />
      <div className='relative z-10 w-screen overflow-x-hidden'>
        <Hero />
        <About />
        <Services />
        <Business />
        <Goals />
        <Stats />
        <Footer />
      </div>
    </main>
  )
}

export default page