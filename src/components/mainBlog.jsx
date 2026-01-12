import { NavLink } from "react-router-dom";
import spinach from "../assets/images/spinach.svg";
import strawberry from "../assets/images/strawberry.svg";
import woman from "../assets/images/woman.svg";

function BlogDate() {
  return (
    <div className="flex items-center gap-2 text-[#70737C] text-sm font-medium mb-3">
      <span className="opacity-60">🕒</span> 12.09.2021
    </div>
  );
}

function BlogButton() {
  return (
    <button className="bg-white text-[#359740] font-bold rounded-xl py-3 px-8 shadow-sm transition-all duration-300 hover:bg-[#359740] hover:text-white z-20 relative border border-transparent hover:border-[#359740]">
      Read
    </button>
  );
}

function MainBlog() {
  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1D2026]">
            Our blog.
          </h2>
          <NavLink
            to="/blog"
            className="text-[#359740] hover:bg-[#359740] hover:text-white transition-all duration-300 text-sm font-bold border-2 rounded-xl border-[#E6E8EC] px-6 py-3"
          >
            Go to our blog
          </NavLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto lg:h-[650px]">
          <div className="md:col-span-2 relative rounded-[32px] bg-[#F1F4F1] p-10 overflow-hidden flex items-center min-h-[320px]">
            <div className="relative z-10 max-w-[420px]">
              <BlogDate />
              <h3 className="font-bold text-[#1D2026] text-[32px] mb-4 leading-tight">
                How to plant spinach correctly in winter
              </h3>
              <p className="text-[#70737C] text-[16px] mb-8 leading-relaxed">
                In most areas, successive sowing can be done from early spring
                until early winter, but more often during hotter months...
              </p>
              <div className="w-fit">
                <BlogButton />
              </div>
            </div>
            <img
              src={spinach}
              alt="Spinach"
              className="absolute right-[-30px] bottom-[-20px] w-[350px] lg:w-[480px] object-contain pointer-events-none"
            />
          </div>

          <div className="md:row-span-2 relative rounded-[32px] bg-[#EFF2F8] p-10 overflow-hidden flex flex-col min-h-[550px]">
            <div className="relative z-10">
              <BlogDate />
              <h3 className="font-bold text-[#1D2026] text-[28px] mb-4 leading-tight">
                How to plant spinach correctly in winter
              </h3>
              <p className="text-[#70737C] text-[16px] mb-8 leading-relaxed">
                In most areas, successive sowing can be done from early spring
                until early winter...
              </p>
              <div className="w-fit">
                <BlogButton />
              </div>
            </div>
            <img
              src={woman}
              alt="Woman"
              className="absolute bottom-0 right-0 h-[60%] lg:h-[65%] object-cover pointer-events-none"
            />
          </div>

          <div className="relative rounded-[32px] bg-[#F1F4F1] p-10 overflow-hidden flex flex-col justify-between min-h-[300px]">
            <div className="relative z-10">
              <BlogDate />
              <h3 className="font-bold text-[#1D2026] text-[22px] max-w-[220px] leading-tight">
                How to plant spinach correctly in winter
              </h3>
            </div>
            <div className="w-fit">
              <BlogButton />
            </div>
            <img
              src={strawberry}
              alt="Strawberry"
              className="absolute right-[-40px] bottom-[-30px] w-[240px] pointer-events-none"
            />
          </div>

          <div className="relative rounded-[32px] bg-[#F1F4F1] p-10 overflow-hidden flex flex-col justify-between min-h-[300px]">
            <div className="relative z-10">
              <BlogDate />
              <h3 className="font-bold text-[#1D2026] text-[22px] max-w-[220px] leading-tight">
                How to plant spinach correctly in winter
              </h3>
            </div>
            <div className="w-fit">
              <BlogButton />
            </div>
            <img
              src={strawberry}
              alt="Strawberry"
              className="absolute right-[-40px] bottom-[-30px] w-[240px] pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainBlog;
