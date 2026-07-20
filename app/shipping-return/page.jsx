import Link from "next/link";

const ShippingAndReturns = () => {
  return (
    <div className="bg-base w-full h-auto flex flex-col px-4 md:px-16 lg:px-20 py-12 md:py-20">
      {/* 1. Header Banner */}
      <div className="max-w-4xl w-full mx-auto border-b border-black/5 pb-8 mb-10">
        <span className="text-accent text-xs md:text-sm font-bold uppercase tracking-widest block mb-2">
          Customer Care
        </span>
        <h1 className="font-gazpacho font-bold text-4xl sm:text-5xl text-base2 mb-4">
          Shipping & Returns
        </h1>
        <p className="font-satoshi text-xs md:text-sm text-gray-500">
          Last Updated: July 20, 2026
        </p>
      </div>

      {/* 2. Core Content */}
      <div className="max-w-4xl w-full mx-auto flex flex-col gap-10 font-satoshi text-gray-700 leading-relaxed">
        {/* Section 1: Shipping Policy */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            1. Shipping & Delivery Methods
          </h2>
          <p>
            We take immense pride in handling your artisanal closet storage
            products with care. Every order is packed securely using 100%
            recyclable, plastic-free protective materials to ensure they reach
            your home pristine.
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              <strong>Processing Timeline:</strong> Orders are prepared, quality
              checked, and shipped out from our facility within 1–2 business
              days.
            </li>
            <li>
              <strong>Standard Shipping:</strong> Deliveries take approximately
              3–5 business days after leaving our warehouse.
            </li>
            <li>
              <strong>Tracking Updates:</strong> Once your package is handed
              over to the courier network, you will instantly receive an
              automated email containing your tracking link.
            </li>
          </ul>
        </section>

        {/* Section 2: Returns Policy */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            2. Our 30-Day Return Guarantee
          </h2>
          <p>
            We want you to love your closet space. If you are not entirely
            satisfied with your premium hangers, we offer a **30-day return
            window** starting from the day your package is marked as delivered.
          </p>
          <p className="font-medium text-base2">
            To qualify for a full refund:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              Items must be entirely unused and kept inside their original box
              packaging.
            </li>
            <li>
              Bundles or complete luxury collection sets must be sent back in
              full rather than split up.
            </li>
            <li>
              Items damaged due to standard wear and tear or incorrect setup
              post-delivery are exempt from refunds.
            </li>
          </ul>
        </section>

        {/* Section 3: How to Start a Return */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            3. How to Process Your Return
          </h2>
          <p>
            Initiating a return is simple. Follow these straightforward
            coordination steps:
          </p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>
              Head over to our{" "}
              <Link
                href="/contact"
                className="text-accent hover:underline font-medium"
              >
                Contact Page
              </Link>{" "}
              and submit a message containing your unique Order ID.
            </li>
            <li>
              Our logistics team will verify the purchase and email you a
              printable pre-paid courier label.
            </li>
            <li>
              Pack the items up, affix the label onto the container securely,
              and drop the bundle off at your nearest shipping center.
            </li>
          </ol>
        </section>

        {/* Section 4: Refunds & Processing Time */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            4. Refund Disbursal Timelines
          </h2>
          <p>
            Once your package arrives back at our hub, our fulfillment team will
            carefully inspect the items. Approved returns are processed
            immediately.
          </p>
          <p>
            The funds will automatically be issued right back onto the original
            payment method utilized during check out. Most banking groups
            require roughly **5–7 business days** to post these dynamic credit
            adjustments back onto your available account balances.
          </p>
        </section>
      </div>
    </div>
  );
};

export default ShippingAndReturns;
