"use client";

import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center transition-all duration-300 ${scrolled
          ? "bg-white shadow-md border-b border-sage/10 h-[70px]"
          : "bg-transparent h-20"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 flex items-center justify-between w-full">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 font-serif text-2xl font-bold text-forest" onClick={closeMenu}>
          <svg
            className="text-sage w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
            <path d="M9 22v-4h4" />
          </svg>
          <span>Dr. Bridget, ND</span>
        </a>

        {/* Desktop Navigation Links */}
        <ul
          className={`lg:flex items-center gap-8 list-none m-0 p-0 transition-all duration-300 lg:static fixed lg:w-auto w-full lg:h-auto h-[calc(100vh-80px)] top-20 lg:bg-transparent bg-white left-0 flex-col lg:flex-row lg:p-0 p-10 ${menuOpen ? "flex left-0 shadow-lg lg:shadow-none" : "hidden"
            }`}
        >
          <li>
            <a href="#" className="font-medium text-charcoal hover:text-sage text-[15px] transition-colors duration-200" onClick={closeMenu}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="font-medium text-charcoal hover:text-sage text-[15px] transition-colors duration-200" onClick={closeMenu}>
              About
            </a>
          </li>
          <li>
            <a href="#services" className="font-medium text-charcoal hover:text-sage text-[15px] transition-colors duration-200" onClick={closeMenu}>
              Services
            </a>
          </li>
          <li>
            <a href="#specialties" className="font-medium text-charcoal hover:text-sage text-[15px] transition-colors duration-200" onClick={closeMenu}>
              Conditions Treated
            </a>
          </li>
          <li>
            <a href="#how-it-works" className="font-medium text-charcoal hover:text-sage text-[15px] transition-colors duration-200" onClick={closeMenu}>
              Patient Resources
            </a>
          </li>
          {/* <li>
            <a href="#blog" className="font-medium text-charcoal hover:text-sage text-[15px] transition-colors duration-200" onClick={closeMenu}>
              Blog
            </a>
          </li> */}
          <li className="w-full mt-4 lg:hidden">
            <a
              href="#contact"
              className="w-full text-center block py-3 px-6 bg-gold text-forest font-semibold rounded-full hover:bg-gold-hover transition-all duration-300"
              onClick={closeMenu}
            >
              Book a Free Discovery Call
            </a>
          </li>
        </ul>

        {/* CTA Button (Desktop) */}
        <div className="hidden lg:block">
          <a
            href="#contact"
            className="inline-flex items-center justify-center py-3 px-6 bg-gold text-forest font-semibold rounded-full hover:bg-gold-hover hover:-translate-y-0.5 shadow-sm hover:shadow-md transition-all duration-300"
          >
            Book a Free Discovery Call
          </a>
        </div>

        {/* Hamburger Menu Toggle Button */}
        <button
          className="lg:hidden block bg-none border-none cursor-pointer z-[60]"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <div className="w-6 h-5 flex flex-col justify-between relative">
            <span
              className={`block h-0.5 w-full bg-forest rounded-sm transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[9px]" : ""
                }`}
            ></span>
            <span
              className={`block h-0.5 w-full bg-forest rounded-sm transition-all duration-300 ${menuOpen ? "opacity-0" : ""
                }`}
            ></span>
            <span
              className={`block h-0.5 w-full bg-forest rounded-sm transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[9px]" : ""
                }`}
            ></span>
          </div>
        </button>
      </div>
    </nav>
  );
}
