"use client";

import Link from "next/link";
import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoCloseOutline, IoSendOutline } from "react-icons/io5";

const navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "#Product", label: "Product" },
    { href: "#Order", label: "Order" },
    { href: "#Contact", label: "Contact" },
  ];
  return (
    <header className=" fixed top-0 left-0 right-0 bg-amber-50 text-black shadow-md">
      <div className="gap-2 flex justify-between px-6 py-6 mx-auto">
        <Link
          href="/"
          className=" tracking-wide group-hover:text-amber-200 transition-colors duration-200"
        >
          <span className="text-4xl">🍕</span>
          <span className="text-3xl text-orange-600 ">Piz</span>
          <span className="text-3xl">za</span>
        </Link>
        <nav className="hidden md:flex items-center  gap-4">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="relative px-2 text-sm hover:text-orange-500 transition-colors duration-200 group"
            >
              {label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-orange-500 group-hover:w-4/5 duration-300 rounded-full" />
            </Link>
          ))}
          <Link
            href="/Order"
            className="ml-4 bg-orange-500 px-2 py-2 hover:bg-orange-500 text-white text-sm font-bold rounded-full 
           transition-all duration-200 hover:shadow-lg hover:shadow-500/30 hover:translate-y-px active:translate-y-0
          "
          >
            Order now
          </Link>
        </nav>

        {/* Hamburger Button */}

        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-orange-400/35 transition-colors duration-200 text-orange-400"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <IoCloseOutline size={28} />
          ) : (
            <GiHamburgerMenu size={22} />
          )}
        </button>
      </div>

      <div
        className={`md:hidden  overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="flex flex-col px-6 pb-6 pt-2 gap-1 border-t border-orange-900/30">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-sm font-semibold text-black hover:text-orange-400 hover:bg-orange-900/20 rounded-lg transition-all duration-200"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/Order"
            onClick={() => setIsOpen(false)}
            className="mt-2 px5 py-3 bg-orange-500 hover:bg-orange-400 text-white rounded-full text-center"
          >
            Order now
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default navbar;
