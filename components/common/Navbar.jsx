"use client";
import Link from "next/link";
import {
  ShoppingBagIcon,
  UserCircleIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { useEffect, useRef, useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const modalRef = useRef(null);
  const mobileMenuRef = useRef(null);

  // Close user dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setIsOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        !event.target.closest(".hamburger-btn")
      ) {
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="flex h-auto w-full max-w-full items-center justify-between p-4 md:px-6 lg:px-8 bg-primary sticky top-0 z-30">
      {/* Brand Name */}
      <div className="brand-name z-40">
        <Link
          href="/"
          className="font-gazpacho font-bold text-3xl md:text-4xl whitespace-nowrap"
        >
          HangerNest.Co
        </Link>
      </div>

      {/* Desktop Navigation Links */}
      {/* Fixed: Uses smaller text and smaller gaps on medium views (around 900px) and grows larger at 1024px */}
      <ul className="hidden md:flex gap-4 lg:gap-8 text-lg lg:text-[1.4rem] font-bold items-center transition-all">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/shop">Products</Link>
        </li>
      </ul>

      {/* Action Buttons & Interactions */}
      <div
        className="cta-btn flex gap-2 sm:gap-4 items-center z-40"
        ref={modalRef}
      >
        {/* Fixed: Adjusted padding on smaller desktop sizes and added whitespace-nowrap to prevent text wrapping */}
        <Link
          href="/contact"
          className="hidden sm:inline-block border-2 border-[#2D5A43] rounded-full p-[0.3rem] px-4 font-bold text-[#2D5A43]! bg-transparent hover:bg-[#2D5A43]! hover:text-white! cursor-pointer transition-all whitespace-nowrap text-sm lg:text-base"
        >
          Contact Us
        </Link>

        {/* <Link href="#" className="items-center">
          <ShoppingBagIcon className="size-7 sm:size-8 text-accent" />
        </Link> */}

        {/* User Account Dropdown Trigger */}
        {/* <div className="relative flex items-center">
          <button
            className="items-center cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle user menu"
          >
            <UserCircleIcon className="size-7 sm:size-8 text-accent" />
          </button>

          {isOpen && (
            <div className="absolute right-0 top-12 w-40 rounded-md bg-white text-gray-800 border border-base2 z-50 flex flex-col justify-center text-center overflow-hidden shadow-lg">
              <Link
                href="#"
                className="border-b border-gray-200 w-full p-2 hover:bg-gray-100"
              >
                Sign In
              </Link>
              <Link href="#" className="w-full p-2 hover:bg-gray-100">
                Sign Out
              </Link>
            </div>
          )}
        </div> */}

        {/* Hamburger Mobile Menu Toggle Button */}
        <button
          className="hamburger-btn block md:hidden items-center cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <XMarkIcon className="size-7 sm:size-8 text-accent" />
          ) : (
            <Bars3Icon className="size-7 sm:size-8 text-accent" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="absolute top-full left-0 w-full bg-primary border-t border-opacity-10 border-black p-6 shadow-xl flex flex-col gap-6 text-[1.2rem] font-bold md:hidden z-30 transition-all duration-300 ease-in-out"
        >
          <ul className="flex flex-col gap-4">
            <li>
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)}>
                Shop
              </Link>
            </li>
          </ul>
          {/* Contact button falls inside drawer on extra small screens */}
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="sm:hidden block text-center border-2 rounded-full p-2 font-bold text-accent bg-base cursor-pointer"
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
