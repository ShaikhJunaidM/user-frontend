"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FunnelIcon, Squares2X2Icon } from "@heroicons/react/24/outline";
import { cards } from "@/data/cards";

// Dummy product data matching your aesthetic

const ShopPage = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProducts =
    activeFilter === "all"
      ? cards
      : cards.filter((p) => p.type === activeFilter);

  return (
    <div className="bg-base w-full h-auto flex flex-col px-4 md:px-16 lg:px-20 py-10">
      {/* 1. Page Header */}
      <div className="border-b border-black/5 pb-6 mb-8">
        <h1 className="font-gazpacho font-bold text-3xl md:text-5xl text-base2 mb-2">
          The Flagship Collections
        </h1>
        <p className="font-satoshi font-normal text-sm md:text-base text-gray-600">
          Showing {filteredProducts.length} premium, sustainably sourced
          organization essentials.
        </p>
      </div>

      {/* 2. Main Content Split Layout */}
      <div className="flex flex-col lg:flex-row gap-8 w-full items-start">
        {/* Left Side: Category Filters */}
        {/* Stacks horizontal on mobile/tablet, pins vertically on desktop */}
        <div className="w-full lg:w-64 shrink-0 flex flex-col gap-4">
          <div className="flex items-center gap-2 font-gazpacho font-bold text-lg text-base2 border-b border-black/5 pb-2 lg:flex">
            <FunnelIcon className="size-5 text-accent" />
            <span>Filter By Material</span>
          </div>

          {/* Filter Option Buttons Group */}
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto scrollbar-none py-1 lg:py-0 w-full whitespace-nowrap lg:whitespace-normal">
            {[
              { id: "all", label: "All Products" },
              { id: "wooden", label: "Wooden Sets" },
              { id: "velvet", label: "Velvet Sets" },
              { id: "satin", label: "Satin Sets" },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setActiveFilter(btn.id)}
                className={`px-4 py-2 lg:px-3 lg:py-2 rounded-full lg:rounded-md text-xs md:text-sm font-satoshi font-medium text-left transition-all cursor-pointer ${
                  activeFilter === btn.id
                    ? "bg-accent text-white! shadow-sm"
                    : "bg-black/5 text-gray-700 hover:bg-black/10"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Product Card Grid Container */}
        <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 lg:gap-x-6 lg:gap-y-10">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative flex flex-col w-full h-auto"
            >
              {/* Card Image Frame */}
              <div className="relative w-full aspect-4/5 bg-black/5 overflow-hidden rounded-sm cursor-pointer">
                <Image
                  src={product.src}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Instant Quick Add Overlay (Hidden on Mobile, Slides up on Hover) */}
                <div className="absolute inset-x-0 bottom-0 p-3 bg-linear-to-t from-black/60 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hidden md:block">
                  <button className="w-full py-2 bg-white text-accent! hover:bg-gray-100 rounded-sm font-satoshi text-xs font-bold tracking-wide uppercase shadow-md cursor-pointer">
                    Quick Add +
                  </button>
                </div>
              </div>

              {/* Product Metadata Descriptions */}
              <div className="mt-3 flex flex-col gap-0.5">
                <h3 className="font-satoshi font-medium text-sm md:text-base text-base2 tracking-tight group-hover:text-accent transition-colors line-clamp-1">
                  <Link href={`/product/${product.id}`}>{product.name}</Link>
                </h3>
                <span className="font-satoshi font-bold text-sm md:text-base text-accent after:content-['.00'] after:text-xs">
                  {product.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
