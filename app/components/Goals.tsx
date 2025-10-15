import React from "react";

const Goals = () => {
  return (
    <section className="bg-white p-4 sm:p-8 md:p-16 lg:p-32">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-xl font-bold text-blue-600">Our Goals</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Goal 1 */}
        <div className="rounded-[32px] bg-blue-600 text-white px-6 py-10 text-2xl leading-[30px] tracking-[0.5px] text-center shadow-md">
          <div className="flex justify-center mb-4">
            <img
              src="/rocket.svg"
              alt="Launch operations"
              className="h-12 w-12"
            />
          </div>
          <p className="text-lg font-medium">
            Launch operations within 6 months.
          </p>
        </div>

        {/* Goal 2 */}
        <div className="rounded-[32px] bg-blue-600 text-white px-6 py-10 text-2xl leading-[30px] tracking-[0.5px] text-center shadow-md">
          <div className="flex justify-center mb-4">
            <img
              src="/revenue.svg"
              alt="Achieve revenue"
              className="h-12 w-12"
            />
          </div>
          <p className="text-lg font-medium">
            Achieve 1 Billion in revenue by 2nd year.
          </p>
        </div>

        {/* Goal 3 */}
        <div className="rounded-[32px] bg-blue-600 text-white px-6 py-10 text-2xl leading-[30px] tracking-[0.5px] text-center shadow-md">
          <div className="flex justify-center mb-4">
            <img
              src="/clients.svg"
              alt="Secure clients"
              className="h-12 w-12"
            />
          </div>
          <p className="text-lg font-medium">
            Secure 2500 SME clients and 20,000 retail users by Year 1.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Goals;
