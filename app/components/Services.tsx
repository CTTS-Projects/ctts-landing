import React from "react";

const Services = () => {
  return (
    <section className="bg-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 m-4 sm:m-8 md:m-16 lg:m-[120px]">
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-2xl font-bold text-gradient-to-r from-[#0AB3F6] to-[#1B1098]">
          Innovative Solutions for the Digital Future
        </h2>
        <p className="text-gray-600 mt-4">
          At CTTS, we design technology that empowers progress — from
          intelligent AI systems to adaptive cybersecurity and strategic digital
          trading tools.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* AI Technologies Card */}
        <div className="border rounded-lg p-6 shadow-md text-center">
          <div className="flex justify-center mb-4">
            <img src="/ai-icon.svg" alt="AI Technologies" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">
            AI Technologies
          </h3>
          <p className="text-gray-600 mt-2">
            Creative AI tools for problem solving & innovation.
          </p>
          <p className="text-gray-500 mt-2">
            Smart tools that help businesses analyze, automate, and innovate
            faster than ever.
          </p>
        </div>

        {/* Cybersecurity Card */}
        <div className="border rounded-lg p-6 shadow-md text-center">
          <div className="flex justify-center mb-4">
            <img src="/cybersecurity-icon.svg" alt="Cybersecurity" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">Cybersecurity</h3>
          <p className="text-gray-600 mt-2">
            Adaptive systems ensuring digital safety.
          </p>
          <p className="text-gray-500 mt-2">
            Advanced protection frameworks tailored for individuals, startups,
            and enterprises.
          </p>
        </div>

        {/* Crypto & Digital Trading Card */}
        <div className="border rounded-lg p-6 shadow-md text-center">
          <div className="flex justify-center mb-4">
            <img src="/trading-icon.svg" alt="Crypto & Digital Trading" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">
            Crypto & Digital Trading
          </h3>
          <p className="text-gray-600 mt-2">
            Actionable analytics for smarter decisions.
          </p>
          <p className="text-gray-500 mt-2">
            Actionable data and analytics that simplify trading and support
            informed financial decisions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
