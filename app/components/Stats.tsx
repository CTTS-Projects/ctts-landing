import React from "react";

const Stats = () => {
  return (
    <section className="bg-white p-4 sm:p-8 md:p-16 lg:p-32">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl leading-tight md:leading-[48px] tracking-[0.5px] font-medium text-blue-600">
          Empowering Nigerian Businesses, Inspiring Global Innovation
        </h2>
        <p className="text-gray-600 text-xl sm:text-2xl md:text-[30px] leading-tight md:leading-[40px] tracking-[0.5px] font-semibold mt-4">
          CTTS equips Nigerian entrepreneurs, traders, and tech enthusiasts with
          digital tools that redefine what’s possible — building a smarter, more
          secure future for all.
        </p>
      </div>

      <div className="text-gray-700 text-base sm:text-lg md:text-xl lg:text-[24px] text-center mb-8 md:mb-12">
        <p className="leading-relaxed md:leading-[32px] tracking-[0.5px] font-normal">
          At CTTS, our mission is to bridge the tech gap in Nigeria by
          delivering innovative, accessible, and secure digital solutions. We
          recognize the challenges faced by small enterprises, startups, and
          independent traders from limited digital resources to cybersecurity
          threats and we’re tackling them through creative technology that
          drives growth and inclusion.
        </p>
        <p className="leading-[32px] tracking-[0.5px] font-normal mt-4">
          From small enterprises to individual traders, we make cutting-edge
          technology accessible and usable, ensuring that everyone regardless of
          background or scale can thrive in the digital economy.
        </p>
        <p className="leading-[32px] tracking-[0.5px] font-normal mt-4">
          Our vision goes beyond borders, as we aim to advance Africa’s digital
          strength on a global scale. By nurturing local talent, building
          sustainable systems, and promoting secure digital trade, CTTS is
          positioning Nigeria and Africa at large as a driving force in the
          global tech ecosystem.
        </p>
      </div>

      <div className="text-center mb-8">
        <h3 className="text-lg font-bold text-blue-600">
          Key Highlights / Stats
        </h3>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Highlight 1 */}
        <div className="flex flex-col items-center">
          <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center mb-4">
            <img
              src="/building-icon.svg"
              alt="Empowering Businesses"
              className="h-6 w-6 text-white"
            />
          </div>
          <p className="text-gray-700 text-center">
            Empowering 500+ Nigerian Businesses
          </p>
        </div>

        {/* Highlight 2 */}
        <div className="flex flex-col items-center">
          <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center mb-4">
            <img
              src="/ai-icon.svg"
              alt="AI and Cyber Solutions"
              className="h-6 w-6 text-white"
            />
          </div>
          <p className="text-gray-700 text-center">
            Innovative AI and Cyber Solutions for All
          </p>
        </div>

        {/* Highlight 3 */}
        <div className="flex flex-col items-center">
          <div className="h-12 w-12 bg-gray-200 rounded-full flex items-center justify-center mb-4">
            <img
              src="/globe2.svg"
              alt="Expanding Impact"
              className="h-6 w-6 text-white"
            />
          </div>
          <p className="text-gray-700 text-center">
            Expanding Impact Across Africa and Beyond
          </p>
        </div>
      </div>
    </section>
  );
};

export default Stats;
