import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <div className="navbar">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <NavLink to="/">
            <img
              src="/src/assets/svg/logo.svg"
              alt="logo"
              className="w-24 md:w-28 lg:w-32"
            />
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-[#70737C] text-sm">
            <NavLink to="/products" className="hover:text-[#359740] transition">
              All Product
            </NavLink>

            <span className="text-gray-300">|</span>

            <NavLink to="/about" className="hover:text-[#359740] transition">
              About Sedra
            </NavLink>

            <span className="text-gray-300">|</span>

            <NavLink to="/blog" className="hover:text-[#359740] transition">
              Our Blog
            </NavLink>

            <span className="text-gray-300">|</span>

            <NavLink to="/contacts" className="hover:text-[#359740] transition">
              Contacts
            </NavLink>
          </nav>

          {/* Social Media */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/src/assets/svg/instagram.svg"
                alt="instagram"
                className="w-5 h-5 cursor-pointer hover:opacity-70 transition"
              />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/src/assets/svg/facebook.svg"
                alt="facebook"
                className="w-5 h-5 cursor-pointer hover:opacity-70 transition"
              />
            </a>
          </div>

          {/* Search Input */}
          <div className="hidden md:block relative">
            <img
              src="/src/assets/svg/search.svg"
              alt="search"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
            />
            <input
              type="text"
              placeholder="Search"
              className="border border-gray-300 rounded-2xl pl-9 pr-3 py-2 text-sm w-48 lg:w-64 focus:outline-none focus:border-[#359740] transition"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3 md:gap-4">
            <img
              src="/src/assets/svg/favourite.svg"
              alt="favourite"
              className="w-6 h-6 cursor-pointer hover:opacity-70 transition"
            />
            <img
              src="/src/assets/svg/Karzina.svg"
              alt="karzina"
              className="w-6 h-6 cursor-pointer hover:opacity-70 transition"
            />

            {/* Hamburger Menu - RASM */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2"
            >
              <img
                src="/src/assets/svg/menu.svg"
                alt="menu"
                className="w-6 h-6"
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white shadow-lg rounded-lg mt-2 py-4 pl-6 pr-4">
            {/* Search - mobile uchun */}
            <div className="md:hidden relative mb-6">
              <img
                src="/src/assets/svg/search.svg"
                alt="search"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
              />
              <input
                type="text"
                placeholder="Search"
                className="w-full border border-gray-300 rounded-2xl pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-[#359740] transition"
              />
            </div>

            {/* All Vegetables */}
            <div className="py-3 border-b border-gray-200">
              <NavLink
                to="/vegetables"
                className="text-[#2C3E3A] font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                All vegetables
              </NavLink>
            </div>

            {/* Bundles */}
            <div className="py-3 border-b border-gray-200">
              <button
                onClick={() => toggleDropdown("bundles")}
                className={`w-full flex items-center justify-between font-medium ${
                  openDropdown === "bundles"
                    ? "text-[#359740]"
                    : "text-[#2C3E3A]"
                }`}
              >
                <span>Bundles</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === "bundles" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>

            {/* Herbs */}
            <div className="py-3 border-b border-gray-200">
              <button
                onClick={() => toggleDropdown("herbs")}
                className={`w-full flex items-center justify-between font-medium ${
                  openDropdown === "herbs" ? "text-[#359740]" : "text-[#2C3E3A]"
                }`}
              >
                <span>Herbs</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === "herbs" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>

            {/* Vegetables */}
            <div className="border-b border-gray-200">
              <button
                onClick={() => toggleDropdown("vegetables")}
                className={`w-full flex items-center justify-between font-medium py-3 ${
                  openDropdown === "vegetables"
                    ? "text-[#359740]"
                    : "text-[#2C3E3A]"
                }`}
              >
                <span>Vegetables</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === "vegetables" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {openDropdown === "vegetables" && (
                <div className="pl-4 pb-3 space-y-2">
                  <NavLink
                    to="/vegetables/cucumber"
                    className="block text-[#70737C] py-2 hover:text-[#359740]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Cucumber
                  </NavLink>
                  <NavLink
                    to="/vegetables/onion"
                    className="block text-[#70737C] py-2 hover:text-[#359740]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Onion
                  </NavLink>
                  <NavLink
                    to="/vegetables/garlic"
                    className="block text-[#70737C] py-2 hover:text-[#359740]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Garlic
                  </NavLink>
                </div>
              )}
            </div>

            {/* Fruits */}
            <div className="py-3 border-b border-gray-200">
              <button
                onClick={() => toggleDropdown("fruits")}
                className={`w-full flex items-center justify-between font-medium ${
                  openDropdown === "fruits"
                    ? "text-[#359740]"
                    : "text-[#2C3E3A]"
                }`}
              >
                <span>Fruits</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === "fruits" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>

            {/* Supplies */}
            <div className="py-3 border-b border-gray-200">
              <button
                onClick={() => toggleDropdown("supplies")}
                className={`w-full flex items-center justify-between font-medium ${
                  openDropdown === "supplies"
                    ? "text-[#359740]"
                    : "text-[#2C3E3A]"
                }`}
              >
                <span>Supplies</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === "supplies" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>

            {/* Flowers */}
            <div className="py-3 border-b border-gray-200">
              <button
                onClick={() => toggleDropdown("flowers")}
                className={`w-full flex items-center justify-between font-medium ${
                  openDropdown === "flowers"
                    ? "text-[#359740]"
                    : "text-[#2C3E3A]"
                }`}
              >
                <span>Flowers</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === "flowers" ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>

            {/* Our blog */}
            <div className="py-4 border-b border-gray-200">
              <NavLink
                to="/blog"
                className="flex items-center justify-between group"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-[#2C3E3A] font-medium group-hover:text-[#359740] transition">
                  Our blog
                </span>
                <div className="w-5 h-5 bg-[#359740] rounded-full flex items-center justify-center group-hover:bg-[#2d7d35] transition">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </NavLink>
            </div>

            {/* About Seedra */}
            <div className="py-4 border-b border-gray-200">
              <NavLink
                to="/about"
                className="flex items-center justify-between group"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-[#2C3E3A] font-medium group-hover:text-[#359740] transition">
                  About Seedra
                </span>
                <div className="w-5 h-5 bg-[#359740] rounded-full flex items-center justify-center group-hover:bg-[#2d7d35] transition">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </NavLink>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-4 mt-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/src/assets/svg/instagram.svg"
                  alt="instagram"
                  className="w-5 h-5 cursor-pointer opacity-60 hover:opacity-100 transition"
                />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/src/assets/svg/facebook.svg"
                  alt="facebook"
                  className="w-5 h-5 cursor-pointer opacity-60 hover:opacity-100 transition"
                />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
