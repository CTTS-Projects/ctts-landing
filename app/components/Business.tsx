import React from "react";

const Business = () => {
  return (
    <section className="bg-white px-4 sm:px-8 md:px-16 lg:px-[120px]">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-xl font-bold text-blue-600">Our Business Plan</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Text Section */}
        <div className="text-gray-700">
          <p className="leading-relaxed text-base sm:text-xl md:text-2xl lg:text-3xl">
            CTTS is a tech and trading firm specializing in Al (e.g., creative
            automation and predictive tools), cybersecurity (e.g., adaptive
            threat protection), and digital currency trading insights (e.g.,
            blockchain analytics and secure platforms). We address Nigeria's
            high demand for innovative tech amid rapid digital adoption,
            targeting SMEs, fintechs, and retail investors. Our creative edge
            lies in user-centric, culturally tailored solutions that blend
            technology with local insights.
          </p>
        </div>

        {/* Blue Gradient Section */}
        <div className="h-[300px] sm:h-[450px] md:h-[600px] lg:h-[732px] rounded-[16px] sm:rounded-[32px] bg-gradient-to-r from-blue-500 to-blue-800"></div>
      </div>
    </section>
  );
};

export default Business;
