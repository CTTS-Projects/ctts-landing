"use client"

import Image from 'next/image'
import React, { useState } from 'react'
import { Montserrat } from 'next/font/google'

const montserrat = Montserrat({
  weight: ['700', '800'],
  subsets: ['latin'],
})

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="py-4 px-3 relative min-h-screen flex flex-col bg-[url('/bg.svg')] bg-cover bg-center">
      <nav className="w-full flex flex-col md:flex-row items-center justify-between gap-4 px-2 md:px-8 py-4 md:py-6">
        {/* Logo and mobile menu */}
        <div className="w-full md:w-auto flex items-center justify-between md:justify-start">
          <div className="text-white text-xl md:text-2xl font-bold">
            <Image 
              src="/logo.svg" 
              alt="Logo" 
              width={44} 
              height={52} 
              className="md:w-[54px] md:h-[64px] w-[44px] h-[52px]" 
            />
          </div>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <div className={`
          ${isMenuOpen ? 'flex' : 'hidden'} md:flex
          w-full lg:w-[821px]
          flex-col md:flex-row
          items-center
          bg-gradient-to-r from-white/10 via-white/5 to-white/0
          md:rounded-[32px]
          border-2
          py-6 md:py-4
          px-4
          backdrop-blur-[10px]
          md: justify-center
          `}
          style={{
            background: "linear-gradient(47.11deg, rgba(255,255,255,0.12) 45.32%, rgba(255,255,255,0.05) 73.13%)",
            border: "2px solid #FFFFFF1A",
            borderRadius: "24px",
            backdropFilter: "blur(10px)",
          }}
        >
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <a href="#" className="text-white text-base md:text-[20px] font-medium whitespace-nowrap">Services</a>
            <a href="#" className="text-white text-base md:text-[20px] font-medium whitespace-nowrap">Pricing</a>
            <a href="#" className="text-white text-base md:text-[20px] font-medium whitespace-nowrap">About Us</a>
            <a href="#" className="text-white text-base md:text-[20px] font-medium whitespace-nowrap">Contact Us</a>
          </div>
        </div>

        {/* Get Started Button */}
        <div className="hidden md:block">
          <button className="text-[#182AA7] w-[140px] md:w-[216px] h-[44px] md:h-[56px] bg-white rounded-3xl md:rounded-4xl font-medium text-base md:text-lg shadow-md hover:bg-blue-50 transition">
            Get Started
          </button>
        </div>
      </nav>

      <div className="flex flex-col items-center justify-center flex-1 mt-8 md:mt-12 px-2">
        <h1 className={"text-white text-center text-3xl sm:text-4xl md:text-[64px] font-bold leading-tight md:leading-[65px] tracking-[0.5px] max-w-full md:max-w-4xl mb-8 md:mb-12 " + montserrat.className}>
          Bridging the Gap in Tech &amp; Trading with AI, Cybersecurity,
          <br className="hidden md:block" /> and Digital Insights
        </h1>
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 w-full max-w-[700px]">
          <button className="bg-white w-full md:w-[318px] h-[56px] md:h-[88px] text-[#182AA7] font-semibold text-base md:text-lg px-6 md:px-10 py-3 md:py-4 rounded-[12px] md:rounded-[16px] shadow hover:bg-blue-50 transition">
            Get Started
          </button>
          <button className="bg-transparent w-full md:w-[318px] h-[56px] md:h-[88px] text-white font-semibold text-base md:text-lg px-6 md:px-10 py-3 md:py-4 rounded-[12px] md:rounded-[16px] border border-white/60 hover:bg-white/10 transition">
            Explore Our Solutions
          </button>
        </div>
      </div>
    </div>
  )
}

export default Hero