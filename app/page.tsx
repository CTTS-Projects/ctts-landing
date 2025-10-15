import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Business from './components/Business'
import Goals from './components/Goals'
import Stats from './components/Stats'
import Footer from './components/Footer'

const page = () => {
  return (
    <div className='bg-white w-screen overflow-x-hidden'>
      <Hero />
      <About />
      <Services />
      <Business />
      <Goals />
      <Stats />
      <Footer />
    </div>
  )
}

export default page