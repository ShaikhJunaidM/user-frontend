import Link from "next/link";

const TermsOfService = () => {
  return (
    <div className="bg-base w-full h-auto flex flex-col px-4 md:px-16 lg:px-20 py-12 md:py-20">
      {/* 1. Header Banner */}
      <div className="max-w-4xl w-full mx-auto border-b border-black/5 pb-8 mb-10">
        <span className="text-accent text-xs md:text-sm font-bold uppercase tracking-widest block mb-2">
          Legal & Compliance
        </span>
        <h1 className="font-gazpacho font-bold text-4xl sm:text-5xl text-base2 mb-4">
          Terms of Service
        </h1>
        <p className="font-satoshi text-xs md:text-sm text-gray-500">
          Last Updated: July 20, 2026
        </p>
      </div>

      {/* 2. Core Terms Content Grid */}
      <div className="max-w-4xl w-full mx-auto flex flex-col gap-10 font-satoshi text-gray-700 leading-relaxed">
        {/* Introduction Block */}
        <section className="flex flex-col gap-3">
          <p>
            Welcome to **HangerNest.Co**. These Terms of Service outline the
            rules and regulations for the use of our digital storefront and
            fulfillment services.
          </p>
          <p>
            By accessing this website, we assume you accept these terms and
            conditions in full. Do not continue to use HangerNest.Co if you do
            not agree to take all of the terms stated on this page.
          </p>
        </section>

        {/* Section 1: Intellectual Property */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            1. Intellectual Property Rights
          </h2>
          <p>
            Unless otherwise stated, HangerNest.Co and/or its licensors own the
            intellectual property rights for all material on this site. All
            intellectual property rights are reserved. You may access this from
            HangerNest.Co for your own personal use subjected to restrictions
            set in these terms and conditions.
          </p>
          <p className="font-medium text-base2">You must not:</p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              Republish material, product imagery, or copy text from our web
              domains.
            </li>
            <li>
              Sell, rent, or sub-license specialized product designs or catalog
              contents.
            </li>
            <li>
              Reproduce, duplicate, or copy proprietary design shapes or
              material finishes.
            </li>
          </ul>
        </section>

        {/* Section 2: User Accounts */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            2. Account Responsibility & Security
          </h2>
          <p>
            If you create an account on our storefront, you are solely
            responsible for maintaining the confidentiality of your credentials
            and tracking activity occurring under your profile name.
          </p>
          <p>
            We reserve the right to refuse service, terminate accounts, remove
            or edit product review text, or cancel product orders in our sole
            discretion if fraudulent or unlawful activity is suspected.
          </p>
        </section>

        {/* Section 3: Commercial Terms & Purchases */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            3. Pricing, Billing, and Shipping
          </h2>
          <p>
            All prices listed on the{" "}
            <Link
              href="/shop"
              className="text-accent hover:underline font-medium"
            >
              Flagship Collections
            </Link>{" "}
            page are subject to change without prior notice. We make every
            effort to display true product dimensions and material
            configurations accurately, but minor natural timber hue variances
            are expected in premium artisanal items.
          </p>
          <p>
            We reserve the right to refuse or limit any order placed with us. In
            the event that we make a change to or cancel an order, we will
            attempt to notify you by contacting the email address provided at
            the time the order was generated.
          </p>
        </section>

        {/* Section 4: Limitation of Liability */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            4. Limitation of Liability
          </h2>
          <p>
            In no event shall HangerNest.Co, nor any of its officers, directors,
            and employees, be held liable for anything arising out of or in any
            way connected with your use of this website whether such liability
            is under contract. HangerNest.Co shall not be held liable for any
            indirect, consequential, or special liability arising out of your
            utilization of our products or online platform.
          </p>
        </section>

        {/* Section 5: Modifications */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            5. Revisions and Errata
          </h2>
          <p>
            HangerNest.Co is permitted to revise these terms at any time as it
            sees fit, and by using this website you are expected to review these
            terms on a regular basis to ensure you understand all conditions
            governing the use of this storefront portal.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;
