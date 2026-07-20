"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

export default function Carousel({ items }) {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      // Scrolls dynamic column widths cleanly per view window size
      const scrollAmount = clientWidth * 0.75;

      scrollContainerRef.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - scrollAmount
            : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="hero-content bg-base w-full h-auto flex flex-col px-4 md:px-12 lg:px-20">
      {/* Responsive Typography Wrapper */}
      <div className="heading">
        <h1 className="font-gazpacho font-bold text-3xl sm:text-4xl lg:text-[45px] text-base2 mt-6 mb-1">
          Featured Essentials
        </h1>
      </div>
      <div className="hero-para text-base sm:text-lg lg:text-xl">
        <p className="font-satoshi font-normal">
          Discover our most-loved sustainable hangers, crafted for durability
          and style.
        </p>
      </div>

      <div className="relative w-full mt-4 mb-6">
        {/* Left Arrow Button - Hidden on mobile, pops out dynamically on desktop sizes */}
        <button
          onClick={() => scroll("left")}
          className="hidden md:block absolute -left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full border border-gray-300 bg-white hover:bg-gray-50 active:scale-95 transition shadow-md cursor-pointer"
          aria-label="Scroll left"
        >
          <ArrowLeftIcon className="size-5 lg:size-6 text-base2" />
        </button>

        {/* Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 w-full p-2 overflow-x-auto scrollbar-none scroll-smooth snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items?.map((item) => (
            <div
              key={item.id}
              /* 
                Responsive Card Layouts:
                - Mobile: ~1.5 items visible (w-[70%] makes swiping intuitive)
                - Tablet: ~2.5 items visible (sm:w-[40%])
                - Desktop: Locks right back to your exact calc(25% - 12px) 4-column spacing
              */
              className="snap-start shrink-0 w-[70%] sm:w-[40%] md:w-[calc(25%-12px)]"
            >
              {/* Image Card Container */}
              <div className="group relative h-64 overflow-hidden cursor-pointer rounded-sm">
                <Image
                  src={item.src}
                  alt={item.name}
                  sizes="(max-width: 640px) 70vw, (max-width: 768px) 40vw, 25vw"
                  fill
                  className="object-cover transition-transform duration-500 ease-out delay-200 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 pointer-events-none" />
              </div>

              {/* Item Info Metas */}
              <div className="my-3">
                <h3 className="font-medium tracking-[0.3px] text-accent md:text-[18px]">
                  {item.name}
                </h3>
                <span className="text-accent md:text-[17px] font-bold after:content-['.00'] after:text-accent">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow Button - Hidden on mobile, pops out dynamically on desktop sizes */}
        <button
          onClick={() => scroll("right")}
          className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full border border-gray-300 bg-white hover:bg-gray-50 active:scale-95 transition shadow-md cursor-pointer"
          aria-label="Scroll right"
        >
          <ArrowRightIcon className="size-5 lg:size-6 text-base2" />
        </button>
      </div>
    </div>
  );
}
