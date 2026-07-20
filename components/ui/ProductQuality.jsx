import Image from "next/image";

const ProductQuality = () => {
  return (
    <>
      <div className="hero-content bg-base w-full h-auto flex flex-col">
        {/* Responsive Header Spacing */}
        <div className="heading px-4 md:px-16 lg:px-20">
          <h1 className="font-gazpacho font-bold text-3xl sm:text-4xl lg:text-[45px] text-base2 mt-8 mb-1">
            Engineered for Longevity
          </h1>
        </div>

        {/* Responsive Paragraph Spacing */}
        <div className="hero-para text-lg md:text-xl px-4 md:px-16 lg:px-20">
          <p className="font-satoshi font-normal">
            Explore our curated collection of sustainable cloth hangers,
            designed for durability and elegance.
          </p>
        </div>

        {/* Responsive Features Grid */}
        {/* Fixed: Switched from flex wrap to a standard responsive grid wrapper with fluid dynamic paddings */}
        <div className="image_grids-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full mt-8 mb-6 px-4 md:px-16 py-5">
          {/* Feature Card 1 */}
          <div className="img-container relative w-full h-auto">
            <Image
              src="/images/quality-img/image1.jpg"
              alt="cotton-img"
              width={50}
              height={50}
              className="object-contain"
            />
            <h2 className="font-gazpacho font-bold text-xl md:text-2xl my-4 text-base2">
              Organic Cotton
            </h2>
            <p className="font-satoshi font-normal leading-relaxed text-sm md:text-base2">
              Our premium cotton is sourced from sustainable farms, ensuring a
              soft yet incredibly strong base that resists wear and tear.
            </p>
          </div>

          {/* Feature Card 2 */}
          <div className="img-container relative w-full h-auto">
            <Image
              src="/images/quality-img/image2.jpg"
              alt="hooks-img"
              width={50}
              height={50}
              className="object-contain"
            />
            <h2 className="font-gazpacho font-bold text-xl md:text-2xl my-4 text-base2">
              Reinforced Hooks
            </h2>
            <p className="font-satoshi font-normal leading-relaxed text-sm md:text-base2">
              Every hanger features a heavy-duty, rust-resistant metal hook
              designed to support the weight of even the heaviest garments.
            </p>
          </div>

          {/* Feature Card 3 */}
          <div className="img-container relative w-full h-auto sm:col-span-2 lg:col-span-1 sm:max-w-md sm:mx-auto lg:max-w-none">
            <Image
              src="/images/quality-img/image3.jpg"
              alt="dyes-img"
              width={50}
              height={50}
              className="object-contain"
            />
            <h2 className="font-gazpacho font-bold text-xl md:text-2xl my-4 text-base2">
              Eco-Friendly Dyes
            </h2>
            <p className="font-satoshi font-normal leading-relaxed text-sm md:text-base2">
              We utilize non-toxic, plant-based dyes that preserve the integrity
              of the fabric while providing vibrant, long-lasting colors.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductQuality;
