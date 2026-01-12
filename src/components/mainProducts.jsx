import { useState } from "react";
import { NavLink } from "react-router-dom";
import sedraCilantro from "../assets/svg/sedra_cilantro1.svg";
import sedraCorn from "../assets/svg/sedra_corn.svg";
import sedraSpinach from "../assets/svg/sedra_spinach.svg";

import all from "../assets/icons/All.svg";
import bundles from "../assets/icons/Bundles.svg";
import herbs from "../assets/icons/Herbs.svg";
import vegetables from "../assets/icons/Vegetables.svg";
import fruits from "../assets/icons/Fruits.svg";
import supplies from "../assets/icons/Supplies.svg";
import flowers from "../assets/icons/Flowers.svg";

const categoriesData = [
  { id: "all", name: "ALL", icon: all },
  { id: "bundles", name: "BUNDLES", icon: bundles },
  { id: "herbs", name: "HERBS", icon: herbs },
  { id: "vegetables", name: "VEGETABLES", icon: vegetables },
  { id: "fruits", name: "FRUITS", icon: fruits },
  { id: "supplies", name: "SUPPLIES", icon: supplies },
  { id: "flowers", name: "FLOWERS", icon: flowers },
];

const productsData = [
  {
    id: 1,
    image: sedraCilantro,
    title: "Seedra Cilantro Seeds for Planting Indoor and Outdoor",
    rating: 4,
    reviews: 123,
    price: 12.56,
    oldPrice: 17.98,
    isFavorite: false,
    isHot: false,
    category: "bundles",
  },
  {
    id: 2,
    image: sedraCorn,
    title:
      "SEEDRA Corn - Bodacious Hybrid Seeds for Indoor and Outdoor Planting",
    rating: 5,
    reviews: 236,
    price: 19.6,
    oldPrice: 22.55,
    isFavorite: true,
    isHot: false,
    category: "herbs",
  },
  {
    id: 3,
    image: sedraSpinach,
    title: "SEEDRA Spinach Seeds for Indoor and Outdoor Planting",
    rating: 3,
    reviews: 345,
    price: 15.75,
    oldPrice: null,
    isHot: false,
    isFavorite: false,
    category: "fruits",
  },
  {
    id: 4,
    image: sedraSpinach,
    title: "Seedra Cilantro Seeds for Planting Indoor and Outdoor",
    rating: 4,
    reviews: 589,
    price: 10.84,
    oldPrice: 14.54,
    isHot: true,
    isFavorite: true,
    category: "vegetables",
  },
  {
    id: 5,
    image: sedraCilantro,
    title:
      "SEEDRA Corn - Bodacious Hybrid Seeds for Indoor and Outdoor Planting",
    rating: 5,
    reviews: 875,
    price: 9.54,
    oldPrice: 12.09,
    isHot: true,
    isFavorite: false,
    category: "flowers",
  },
  {
    id: 6,
    image: sedraCorn,
    title: "SEEDRA Spinach Seeds for Indoor and Outdoor Planting",
    rating: 4,
    reviews: 97,
    price: 20.56,
    oldPrice: null,
    isHot: false,
    isFavorite: false,
    category: "supplies",
  },
];

const MainProducts = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filteredProducts =
    activeTab === "all"
      ? productsData
      : productsData.filter((p) => p.category === activeTab);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2C3E3A]">
          Our products.
        </h2>
        <NavLink
          to="/products"
          className="text-[#359740] hover:text-[#2E7D32] transition text-sm font-medium border rounded-xl border-gray-400 w-[130px] h-[51px] flex items-center justify-center"
        >
          View all ({productsData.length})
        </NavLink>
      </div>

      <div className="flex gap-2 md:gap-3 mb-6 md:mb-8 overflow-x-auto scrollbar-hide pb-2">
        {categoriesData.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveTab(category.id)}
            className={`
              flex items-center justify-center gap-2 
              px-4 py-2.5 
              rounded-xl border-2 
              whitespace-nowrap transition 
              flex-shrink-0
              min-w-[100px]
              lg:min-w-[140px]
              h-[44px]
              lg:h-[52px]
              ${
                activeTab === category.id
                  ? "bg-[#359740] text-white border-[#359740]"
                  : "bg-white text-[#70737C] border-gray-200 hover:border-[#359740]"
              }
            `}
          >
            <img
              src={category.icon}
              alt={category.name}
              className={`w-4 h-4 lg:w-5 lg:h-5 ${
                activeTab === category.id ? "brightness-0 invert" : ""
              }`}
            />
            <span className="text-xs lg:text-sm font-medium">
              {category.name}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

const ProductCard = ({ product }) => {
  const [isFavorite, setIsFavorite] = useState(product.isFavorite);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 md:p-6 hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 md:h-64 object-contain"
        />

        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-0 right-0 p-2 rounded-full bg-white shadow-md hover:scale-110 transition"
        >
          <svg
            className={`w-5 h-5 md:w-6 md:h-6 ${
              isFavorite
                ? "fill-[#FFC107] stroke-[#FFC107]"
                : "fill-none stroke-[#70737C]"
            }`}
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {product.isHot && (
          <div className="absolute top-0 left-0 bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1">
            🔥 HOT
          </div>
        )}
      </div>

      <div className="flex items-center gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-3.5 h-3.5 md:w-4 md:h-4 ${
              i < product.rating ? "fill-[#FFC107]" : "fill-gray-300"
            }`}
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="text-xs md:text-sm text-[#70737C] ml-1">
          ({product.reviews})
        </span>
      </div>

      <h3 className="text-sm md:text-base text-[#2C3E3A] font-medium mb-3 md:mb-4 line-clamp-2 flex-grow">
        {product.title}
      </h3>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-col gap-1">
          {product.oldPrice && (
            <span className="text-xs md:text-sm text-gray-400 line-through">
              ${product.oldPrice}
            </span>
          )}
          <span className="text-xl md:text-2xl font-bold text-[#2C3E3A]">
            ${product.price}
          </span>
        </div>

        <button className="p-2 md:p-2.5 rounded-lg border-2 border-[#359740] text-[#359740] hover:bg-[#359740] hover:text-white transition flex-shrink-0">
          <svg
            className="w-5 h-5 md:w-6 md:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MainProducts;
