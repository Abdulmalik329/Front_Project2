import React from "react";
import aboutWoman from "../assets/images/about.svg";

const MainAbout = () => {
  return (
    <section className="w-full container py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Seedra helps to grow fast and efficient
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed">
            SEEDRA Spinach Seeds - contains 600 seeds in 2 Packs and
            professional instructions created by PhD Helga George
          </p>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Be sure of our quality - the freshest batches of this season.
            Non-GMO, Heirloom - our seeds were tested and have the best
            germination ratings.
          </p>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Your easy growing experience is our guarantee
            <br />
            Spinach common culinary uses: salads, soups, smoothies, lasagne,
            pizza, pies, risotto, and more
          </p>

          <p className="text-gray-600 leading-relaxed">
            Proudly sourced in the USA - our garden seeds are grown, harvested,
            and packaged in the USA.
          </p>
        </div>

        <div className="relative flex justify-center">
          <div className="relative w-[420px] h-[420px] rounded-full border-[14px] border-green-300 flex items-center justify-center">
            <img
              src={aboutWoman}
              alt="About woman"
              className="w-[320px] h-[320px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainAbout;
