import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <>
      {/* Dynamic Image Container - Keeps your exact h-80 on desktop (md and up) */}
      <div className="image-container relative w-full h-52 sm:h-64 md:h-80 overflow-hidden">
        <Image
          alt="Hanger_Img"
          src="/images/hero-img/hero-img.png"
          sizes="100vw"
          fill
          className="hero-img object-cover"
          loading="eager"
          priority
        />
      </div>

      {/* Content Section */}
      <div className="hero-content bg-primary w-full h-auto flex items-center justify-center flex-col px-4 text-center">
        {/* Responsive Heading - Hits your exact 68px on desktop */}
        <div className="heading max-w-4xl mx-auto">
          <h1 className="font-gazpacho font-bold text-4xl sm:text-5xl md:text-[68px] text-base2 mt-6 mb-5 leading-tight">
            Elevate Your Closet
          </h1>
        </div>

        {/* Paragraph Text */}
        <div className="hero-para text-center text-lg md:text-xl">
          <p className="max-w-2xl mx-auto leading-relaxed font-medium">
            We curate sustainable cloth hangers designed for luxury storage and
            organizational excellence. Discover a world of artisanal
            craftsmanship and eco-friendly materials.
          </p>
        </div>

        {/* Responsive CTA Button - Retains your two-line text style on desktop */}
        <div className="shop-btn mt-7 mb-22 mx-auto w-full max-w-xs sm:max-w-sm flex justify-center">
          <Link
            href="/shop"
            className="inline-block rounded-full py-2 px-8 sm:px-12 md:p-3 md:pl-20 md:pr-20 bg-accent text-white! font-medium uppercase text-sm sm:text-base md:text-xl transition-all hover:opacity-90 shadow-md whitespace-nowrap md:whitespace-normal md:leading-tight"
          >
            Explore the <br className="hidden md:inline" /> collections
          </Link>
        </div>
      </div>
    </>
  );
};

export default Hero;
