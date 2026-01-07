import React from "react";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <div className="text-[#70737C] border-t border-gray-200 mt-12">
      <div className="container mx-auto px-4 py-6">
        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center justify-center gap-8 mb-6">
          <NavLink
            to="/"
            className="hover:text-[#359740] transition uppercase text-sm font-medium"
          >
            All Products
          </NavLink>

          <span className="text-gray-300">|</span>

          <NavLink
            to="/about"
            className="hover:text-[#359740] transition uppercase text-sm font-medium"
          >
            About Seedra
          </NavLink>

          <span className="text-gray-300">|</span>

          <NavLink
            to="/blog"
            className="hover:text-[#359740] transition uppercase text-sm font-medium"
          >
            Our Blog
          </NavLink>

          <img
            src="/src/assets/svg/logo.svg"
            alt="logo"
            className="w-32 mx-4"
          />

          <NavLink
            to="/terms"
            className="hover:text-[#359740] transition text-sm font-medium"
          >
            Terms&Conditions
          </NavLink>

          <span className="text-gray-300">|</span>

          <NavLink
            to="/privacy"
            className="hover:text-[#359740] transition text-sm font-medium"
          >
            Privacy Policy
          </NavLink>
        </div>

        {/* Mobile/Tablet Layout */}
        <div className="lg:hidden">
          {/* Logo - markazda */}
          <div className="flex justify-center mb-6">
            <img
              src="/src/assets/svg/logo.svg"
              alt="logo"
              className="w-28 sm:w-32"
            />
          </div>

          {/* Links - 2 ustunda */}
          <div className="grid grid-cols-2 gap-4 mb-6 text-center">
            <NavLink
              to="/"
              className="py-2 hover:text-[#359740] transition uppercase text-sm"
            >
              All Products
            </NavLink>
            <NavLink
              to="/terms"
              className="py-2 hover:text-[#359740] transition text-sm"
            >
              Terms&Conditions
            </NavLink>
            <NavLink
              to="/about"
              className="py-2 hover:text-[#359740] transition uppercase text-sm"
            >
              About Seedra
            </NavLink>
            <NavLink
              to="/privacy"
              className="py-2 hover:text-[#359740] transition text-sm"
            >
              Privacy Policy
            </NavLink>
            <NavLink
              to="/blog"
              className="py-2 hover:text-[#359740] transition uppercase text-sm col-span-2"
            >
              Our Blog
            </NavLink>
          </div>
        </div>

        {/* Horizontal Line - faqat mobile/tabletda */}
        <hr className="border-gray-200 my-6 lg:hidden" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 lg:justify-between lg:pt-4 lg:border-t lg:border-gray-200">
          {/* Social Icons */}
          <div className="flex gap-3 order-2 sm:order-1">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/src/assets/svg/insta.svg"
                alt="instagram"
                className="w-6 h-6 cursor-pointer hover:opacity-70 transition"
              />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/src/assets/svg/face.svg"
                alt="facebook"
                className="w-6 h-6 cursor-pointer hover:opacity-70 transition"
              />
            </a>
          </div>

          <p className="text-sm order-1 sm:order-2">All rights reserved</p>
        </div>
      </div>
    </div>
  );
}
