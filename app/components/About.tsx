import React from 'react'
import Image from 'next/image'

const About = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 md:py-24">
      <div className="flex flex-col max-w-[1200px] mx-auto">
        {/* Section Title */}
        <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#0AB3F6] to-[#1B1098] text-2xl sm:text-3xl md:text-4xl font-bold mb-8 md:mb-16 text-center">
          ABOUT US
        </h2>

        {/* Mission Section */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 xl:gap-32 justify-between items-center">
          <div className="flex-1 w-full max-w-[600px]">
            {/* Mission Title */}
            <div className="flex items-center gap-2 mb-4 md:mb-6">
              <Image
                src="/arrow-r.svg"
                alt="Arrow"
                width={32}
                height={32}
                className="w-6 h-6 md:w-8 md:h-8"
              />
              <h3 className="text-black text-xl sm:text-2xl md:text-3xl font-semibold">Our Mission</h3>
            </div>

            {/* Mission Text */}
            <p className="text-black/80 text-base sm:text-lg md:text-[32px] leading-normal md:leading-[48px] tracking-[0.5px] mb-6 md:mb-8">
              To bridge gaps in the tech and trading space by creating innovative AI 
              technologies, robust cybersecurity solutions, and actionable digital currency 
              trading insights through creative tech approaches, empowering Nigerian 
              businesses and individuals with secure, accessible digital tools.
            </p>

            {/* Learn More Button */}
            <button className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0AB3F6] to-[#1B1098] text-white w-full sm:w-[354px] h-[64px] sm:h-[88px] rounded-[16px] text-base sm:text-[20px] font-medium hover:opacity-90 transition-opacity">
              Learn More
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 20 20" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="transform translate-y-[1px] w-5 h-5 sm:w-6 sm:h-6"
              >
                <path 
                  d="M4.16666 10H15.8333" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
                <path 
                  d="M10 4.16666L15.8333 10L10 15.8333" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* Right Side Image */}
          <div className="flex-1 w-full">
            <div className="relative aspect-square w-full max-w-[750px] mx-auto bg-gradient-to-r from-[#0AB3F6] to-[#1B1098] rounded-[16px] sm:rounded-[32px] p-6 sm:p-12">
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About