import { useEffect, useState } from "react";
import avatar from "../assets/images/avatar.svg";

const testimonials = [
  {
    id: 1,
    name: "Carla Samantoes-Diego",
    date: "12.09.2021",
    rating: 4.5,
    text: "SEEDRA Spinach Seeds - contains 600 seeds in 2 Packs and professional instructions created by PhD Helga George Be sure of our quality - the freshest batches of this season. Non-GMO, Heirloom - our seeds were tested and have the best germination ratings.",
    avatar: avatar,
  },
  {
    id: 2,
    name: "Carla Samantoes-Diego",
    date: "12.09.2021",
    rating: 4.5,
    text: "SEEDRA Spinach Seeds - contains 600 seeds in 2 Packs and professional instructions created by PhD Helga George Be sure of our quality - the freshest batches of this season. Non-GMO, Heirloom - our seeds were tested and have the best germination ratings.",
    avatar: avatar,
  },
  {
    id: 3,
    name: "Carla Samantoes-Diego",
    date: "12.09.2021",
    rating: 4.5,
    text: "SEEDRA Spinach Seeds - contains 600 seeds in 2 Packs and professional instructions created by PhD Helga George Be sure of our quality - the freshest batches of this season. Non-GMO, Heirloom - our seeds were tested and have the best germination ratings.",
    avatar: avatar,
  },
];

const Star = ({ fill }) => (
  <svg className="w-5 h-5 container" viewBox="0 0 20 20" fill={fill}>
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const renderStars = (rating) => {
  const stars = [];
  const full = Math.floor(rating);
  const half = rating % 1 !== 0;

  for (let i = 0; i < full; i++) {
    stars.push(<Star key={i} fill="#FFC107" />);
  }

  if (half) {
    stars.push(<Star key="half" fill="url(#half)" />);
  }

  return stars;
};

const MainComments = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setCurrent((i) => (i + 1) % testimonials.length),
      3000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-12 ">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12">
          What our clients say
        </h2>

        <div className="flex justify-center gap-6 overflow-hidden max-w-6xl mx-auto">
          {testimonials.map((t, i) => {
            const pos =
              (i - current + testimonials.length) % testimonials.length;

            const styles =
              pos === 0
                ? "opacity-100 scale-100 w-full md:w-[400px] z-20"
                : pos === 1 || pos === testimonials.length - 1
                ? "opacity-40 scale-90 w-full md:w-[350px] z-10"
                : "opacity-0 scale-75 w-0 hidden";

            return (
              <div
                key={t.id}
                className={`transition-all duration-700 flex-shrink-0 ${styles}`}
              >
                <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
                  <div className="flex gap-4 mb-4">
                    <img
                      src={t.avatar}
                      className="w-14 h-14 md:w-16 md:h-16 rounded-full"
                      alt={t.name}
                    />
                    <div>
                      <h3 className="font-bold text-[#2C3E3A]">{t.name}</h3>
                      <p className="text-xs text-gray-500">{t.date}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">{renderStars(t.rating)}</div>

                  <p className="text-gray-600 text-sm md:text-base">{t.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${
                i === current ? "bg-[#359740] w-8" : "bg-gray-300 w-2"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainComments;
