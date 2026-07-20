import Image from "next/image";
import { categories } from "@/data/categories";

const ShopCategory = () => {
  return (
    <>
      <div className="hero-content bg-base w-full h-auto flex items-center justify-center flex-col px-4">
        {/* Responsive Heading */}
        <div className="heading">
          <h1 className="font-gazpacho font-bold text-3xl sm:text-4xl lg:text-[45px] text-base2 mt-8 mb-1 text-center">
            Shop by Category
          </h1>
        </div>

        {/* Sub-paragraph Text */}
        <div className="hero-para text-center text-lg md:text-xl">
          <p className="max-w-2xl mx-auto leading-relaxed font-satoshi font-normal">
            Explore our curated collection of sustainable cloth hangers,
            designed for durability and elegance.
          </p>
        </div>

        {/* Responsive Image Grid Layout */}
        {/* Switched to responsive CSS grid: 1 col on mobile, 2 on tablet, 4 on desktop */}
        <div className="image_grids-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mt-2 mb-6 p-5 px-4 md:px-10 lg:px-20">
          {categories.map((category) => (
            <div
              key={category.id}
              className="img-container group relative w-full h-64 overflow-hidden cursor-pointer"
            >
              <Image
                src={category.src}
                alt={category.name}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                fill
                className="object-cover transition-transform duration-500 ease-out delay-200 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ShopCategory;
