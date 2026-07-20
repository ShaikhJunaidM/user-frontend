import Image from "next/image";
import Link from "next/link";

const AboutUs = () => {
  return (
    <div className="bg-base w-full h-auto flex flex-col px-4 md:px-16 lg:px-20 py-12 md:py-20">
      {/* 1. Hero / Introduction Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
        <span className="text-accent text-sm md:text-base font-bold uppercase tracking-widest block mb-3">
          Our Purpose
        </span>
        <h1 className="font-gazpacho font-bold text-4xl sm:text-5xl md:text-6xl text-base2 mb-6 leading-tight">
          Crafting a Greener Way to Organize
        </h1>
        <p className="font-satoshi font-normal text-lg md:text-xl leading-relaxed text-gray-700">
          At HangerNest.Co, we believe that luxury storage shouldn’t cost the
          earth. We marry world-class industrial design with deeply sustainable
          supply chains to change the way you interact with your wardrobe.
        </p>
      </div>

      {/* 2. Brand Story Blocks (Alternating Layout) */}
      <div className="flex flex-col gap-16 md:gap-28 max-w-6xl mx-auto w-full">
        {/* Story Block 1: The Problem */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Left Column: Image Wrapper */}
          <div className="relative w-full lg:w-1/2 h-64 sm:h-80 md:h-100 overflow-hidden rounded-sm shadow-sm">
            <Image
              src="/images/cards-img/image2.jpg"
              alt="Artisan wood crafting process"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {/* Right Column: Copy text */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <h2 className="font-gazpacho font-bold text-2xl sm:text-3xl md:text-[38px] text-base2 mb-4 leading-tight">
              The Plastic Problem Hidden In Our Closets
            </h2>
            <p className="font-satoshi font-normal md:text-lg text-gray-700 leading-relaxed mb-4">
              Billions of cheap, brittle plastic hangers end up in landfills
              every single year. They ruin the silhouette of high-quality
              garments and snap under minor loads.
            </p>
            <p className="font-satoshi font-normal md:text-lg text-gray-700 leading-relaxed">
              We knew there had to be a more elegant solution. Our journey began
              with a simple mission: design a permanent, structural alternative
              that treats your clothing like fine art.
            </p>
          </div>
        </div>

        {/* Story Block 2: The Material Choice */}
        {/* Note: `lg:flex-row-reverse` flips the image and text on desktops, but keeps standard top-to-bottom stacks on mobile! */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-16">
          {/* Right Column (Becomes top on mobile): Image Wrapper */}
          <div className="relative w-full lg:w-1/2 h-64 sm:h-80 md:h-100 overflow-hidden rounded-sm shadow-sm">
            <Image
              src="/images/quality-img/image4.jpg"
              alt="Sustainably managed timber forest"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {/* Left Column (Becomes bottom on mobile): Copy text */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <h2 className="font-gazpacho font-bold text-2xl sm:text-3xl md:text-[38px] text-base2 mb-4 leading-tight">
              Honest, Certified Materials
            </h2>
            <p className="font-satoshi font-normal md:text-lg text-gray-700 leading-relaxed mb-4">
              We exclusively harvest fast-growing, renewable timber and
              certified organic bamboo. Every single block of raw material can
              be tracked entirely back to responsibly managed forests.
            </p>
            <p className="font-satoshi font-normal md:text-lg text-gray-700 leading-relaxed">
              Finished with non-toxic, plant-based protective coats, our hangers
              offer pure structural support without chemical off-gassing into
              your premium fabrics.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Bottom Call To Action Block */}
      <div className="bg-primary border border-[#2D5A43]/10 w-full max-w-5xl mx-auto rounded-lg p-8 md:p-12 text-center mt-20 md:mt-32">
        <h3 className="font-gazpacho font-bold text-2xl sm:text-3xl md:text-4xl text-base2 mb-4">
          Experience Organizational Excellence
        </h3>
        <p className="font-satoshi font-normal text-sm md:text-base2 text-gray-700 max-w-xl mx-auto mb-8 leading-relaxed">
          Transform your morning wardrobe selection routine into an intentional,
          aesthetic experience. Discover our flagship collections today.
        </p>
        <div className="shop-btn flex justify-center">
          <Link
            href="/shop"
            className="inline-block rounded-full py-3 px-10 bg-accent text-white! font-medium uppercase text-sm md:text-base transition-all hover:opacity-90 shadow-md tracking-wider"
          >
            Explore Collections
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
