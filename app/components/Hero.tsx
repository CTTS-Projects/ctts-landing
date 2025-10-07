
import Image from 'next/image'
import React from 'react'
import { Montserrat } from 'next/font/google'

const montserrat = Montserrat({
  weight: ['700', '800'],
  subsets: ['latin'],
});

const Hero = () => {
  return (
    <div
      className="py-4 px-3 relative min-h-screen flex flex-col bg-[url('/bg.svg')] bg-cover bg-center"
    >
      <nav className="w-full flex items-center justify-between px-8 py-6">
        <div className="text-white text-2xl font-bold">
          <Image src="/logo.svg" alt="Logo" width={54} height={64} />
        </div>
        <ul
          className="
            flex space-x-16
            w-[821px] h-[80px]
            rounded-[32px]
            border-2
            items-center justify-center
            opacity-100
            text-[20px] font-medium
            shadow-lg
          "
          style={{
            background: "linear-gradient(47.11deg, rgba(255,255,255,0.12) 45.32%, rgba(255,255,255,0.05) 73.13%)",
            border: "2px solid #FFFFFF1A",
            borderRadius: "32px",
            backdropFilter: "blur(10px)",
          }}
        >
          <li><a href="#" className="text-white">Services</a></li>
          <li><a href="#" className="text-white">Pricing</a></li>
          <li><a href="#" className="text-white">About Us</a></li>
          <li><a href="#" className="text-white">Contact Us</a></li>
        </ul>
        <div>
          <button className='text-[#182AA7] w-[216px] h-[56px] bg-white rounded-4xl font-medium text-lg shadow-md hover:bg-blue-50 transition'>Get Started</button>
        </div>
      </nav>
      <div className="flex flex-col items-center justify-center flex-1 mt-12">
        <h1 className={`text-white text-center text-5xl md:text-[64px] font-bold leading-[65px] tracking-[0.5px] max-w-4xl mb-12 ${montserrat.className}`}>
          Bridging the Gap in Tech &amp; Trading with AI, Cybersecurity,<br className="hidden md:block" /> and Digital Insights
        </h1>
        <div className="flex flex-col md:flex-row gap-6">
          <button className="bg-white w-[318px] h-[88px] text-[#182AA7] font-semibold text-lg px-10 py-4 rounded-[16px] shadow hover:bg-blue-50 transition">
            Get Started
          </button>
          <button className="bg-transparent w-[318px] h-[88px] text-white font-semibold text-lg px-10 py-4 rounded-[16px] border border-white/60 hover:bg-white/10 transition">
            Explore Our Solutions
          </button>
        </div>
      </div>
    </div>
  )
}

export default Hero