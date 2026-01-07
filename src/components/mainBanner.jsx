import React from "react";

const mainBanner = () => {
  return (
    <>
      <div className="container mx-auto px-4">
        <div className="w-full min-h-[455px] bg-[#EAF1EB] mb-3 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 p-6 md:p-8 lg:px-12 rounded-2xl">
          <div className="flex flex-col justify-center space-y-4 max-w-xl order-2 lg:order-1">
            <div className="flex items-center justify-center lg:hidden mb-4">
              <img
                src="/src/assets/svg/sedra_cilantro.svg"
                alt="SEEDRA Cilantro Seeds Package"
                className="w-48 sm:w-56 h-auto object-contain"
              />
            </div>

            <div className="flex items-center gap-3 lg:hidden">
              <span className="text-xl md:text-2xl">🔥</span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#2C3E3A]">
                $12.56
              </h2>
              <span className="text-lg md:text-xl text-gray-400 line-through">
                $15.56
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2C3E3A] leading-tight">
              SEEDRA Basil Seeds for Indoor and Outdoor Planting
            </h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Be sure of our quality - the freshest batches of this season.
              Non-GMO, Heirloom - our seeds were tested and have the best
              germination ratings. Your easy growing experience is our guarantee
            </p>

            <div className="hidden lg:flex items-center gap-3">
              <span className="text-2xl">🔥</span>
              <h2 className="text-3xl font-bold text-[#2C3E3A]">$12.56</h2>
              <span className="text-xl text-gray-400 line-through">$15.56</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button className="bg-[#359740] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2d7d35] transition w-full sm:w-auto">
                Add to card
              </button>
              <button className="bg-transparent text-[#359740] px-6 py-2.5 rounded-lg font-semibold hover:bg-white transition w-full sm:w-auto">
                Discover
              </button>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center order-1 lg:order-2">
            <img
              src="/src/assets/svg/sedra_cilantro.svg"
              alt="SEEDRA Cilantro Seeds Package"
              className="w-[350px] h-auto object-contain"
            />
          </div>
        </div>

        <div className="w-full min-h-[104px] bg-[#FFFEF2] flex items-center justify-center rounded-2xl p-4 md:p-6">
          <div className="flex flex-col items-center text-center px-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#2C3E3A] mb-1 md:mb-2">
              We sell seeds
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl">
              that always sprout and gardening supplies which never break
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default mainBanner;
