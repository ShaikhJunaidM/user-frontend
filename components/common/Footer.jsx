import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-primary border-t border-black/10 w-full h-auto px-4 md:px-16 lg:px-20 py-12 mt-12">
      {/* Top Section: Brand & Link Grid */}
      {/* Changed to max 3 columns to account for the removed newsletter section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {/* Column 1: Brand Info */}
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="font-gazpacho font-bold text-3xl text-[#2D5A43]! whitespace-nowrap"
          >
            HangerNest.Co
          </Link>
          <p className="font-satoshi font-normal text-sm leading-relaxed max-w-xs text-gray-700">
            Elevating your closet storage with luxury, artisanal craftsmanship
            and eco-friendly materials designed for longevity.
          </p>
        </div>

        {/* Column 2: Shop Links */}
        <div className="flex flex-col gap-3 lg:pl-8">
          <h4 className="font-gazpacho font-bold text-lg text-base2 tracking-wide uppercase">
            Our Products
          </h4>
          <ul className="flex flex-col gap-2 font-satoshi text-sm font-medium text-[#2D5A43]!">
            <li className="hover:opacity-75 transition-opacity">
              <Link href="#">Wooden Hangers</Link>
            </li>
            <li className="hover:opacity-75 transition-opacity">
              <Link href="#">Satin Hangers</Link>
            </li>
            <li className="hover:opacity-75 transition-opacity">
              <Link href="#">Velvet Collection</Link>
            </li>
            <li className="hover:opacity-75 transition-opacity">
              <Link href="#">Luxury Bundles</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Company Links */}
        <div className="flex flex-col gap-3 lg:pl-8">
          <h4 className="font-gazpacho font-bold text-lg text-base2 tracking-wide uppercase">
            Our Story
          </h4>
          <ul className="flex flex-col gap-2 font-satoshi text-sm font-medium text-[#2D5A43]!">
            <li className="hover:opacity-75 transition-opacity">
              <Link href="/about">About Us</Link>
            </li>
            <li className="hover:opacity-75 transition-opacity">
              <Link href="#">Sustainability</Link>
            </li>
            <li className="hover:opacity-75 transition-opacity">
              <Link href="#">Journal</Link>
            </li>
            <li className="hover:opacity-75 transition-opacity">
              <Link href="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-[#2D5A43]/20 my-6" />

      {/* Bottom Section: Copyright & Social links */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-satoshi text-xs text-gray-600">
        <div>
          &copy; {new Date().getFullYear()} HangerNest.Co. All rights reserved.
        </div>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-[#2D5A43]! font-medium">
          <Link href="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="/our-terms" className="hover:underline">
            Terms of Service
          </Link>
          <Link href="/shipping-return" className="hover:underline">
            Shipping & Returns
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
