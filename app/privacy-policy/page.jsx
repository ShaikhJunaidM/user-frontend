import Link from "next/link";

const PrivacyPolicy = () => {
  return (
    <div className="bg-base w-full h-auto flex flex-col px-4 md:px-16 lg:px-20 py-12 md:py-20">
      {/* 1. Header Banner */}
      <div className="max-w-4xl w-full mx-auto border-b border-black/5 pb-8 mb-10">
        <span className="text-accent text-xs md:text-sm font-bold uppercase tracking-widest block mb-2">
          Legal & Compliance
        </span>
        <h1 className="font-gazpacho font-bold text-4xl sm:text-5xl text-base2 mb-4">
          Privacy Policy
        </h1>
        <p className="font-satoshi text-xs md:text-sm text-gray-500">
          Last Updated: July 20, 2026
        </p>
      </div>

      {/* 2. Core Policy Content Grid */}
      <div className="max-w-4xl w-full mx-auto flex flex-col gap-10 font-satoshi text-gray-700 leading-relaxed">
        {/* Introduction Block */}
        <section className="flex flex-col gap-3">
          <p>
            At **HangerNest.Co**, accessible from our website, protecting your
            personal privacy is one of our foundational priorities. This Privacy
            Policy document outlines the exact categories of data collected and
            logged by our platform and details exactly how we apply it.
          </p>
          <p>
            If you have additional questions or require more explicit details
            regarding our digital data processing architectures, do not hesitate
            to reach out directly through our{" "}
            <Link
              href="/contact"
              className="text-accent hover:underline font-medium"
            >
              Contact Page
            </Link>
            .
          </p>
        </section>

        {/* Section 1: Information Collection */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            1. Information We Collect
          </h2>
          <p>
            The personal information that you are requested to provide, and the
            structural reasons why you are asked to provide it, will be made
            explicitly clear to you at the point we request your data input.
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              <strong>Account Profiles:</strong> When you register an Account,
              we may collect your contact details, including items such as name,
              company name, address, email address, and telephone number.
            </li>
            <li>
              <strong>Transaction Records:</strong> When purchasing products,
              order details and secure tokenized payment information are handled
              via encrypted gateways to complete processing requests.
            </li>
            <li>
              <strong>Communications:</strong> If you contact us directly, we
              may receive additional information about you such as your name,
              email address, phone number, the contents of the message, and any
              attachments you may send us.
            </li>
          </ul>
        </section>

        {/* Section 2: How We Use Data */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            2. How We Use Your Information
          </h2>
          <p>
            We process the data we collect across our server grids in various
            ways, strictly to fulfill operational and customer experience
            commitments, including:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              Provide, operate, maintain, and scale our online flagship
              storefront ecosystem.
            </li>
            <li>
              Improve, personalize, and expand your shopping experience and
              custom product filtering choices.
            </li>
            <li>
              Understand and analyze how you interact with our website to build
              more optimized digital performance steps.
            </li>
            <li>
              Communicate with you regarding logistical updates, order delivery
              checkpoints, customer care, and optional product marketing
              announcements.
            </li>
            <li>
              Detect, prevent, and mitigate malicious security activities or
              coordinate fraud prevention procedures.
            </li>
          </ul>
        </section>

        {/* Section 3: Third-Party Rights */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            3. Third-Party Privacy Controls
          </h2>
          <p>
            HangerNest.Co&apos;s Privacy Policy does not apply to external
            service providers, third-party plug-ins, or alternative web portals.
            Thus, we are advising you to consult the respective Privacy Policies
            of these third-party systems for more detailed information, which
            may include their procedures on how to opt-out of specific data
            tracking hooks.
          </p>
          <p>
            You can choose to disable cookies through your individual browser
            options. To know more detailed cookie management information with
            specific web browsers, it can be found at the browser&apos;s
            respective websites.
          </p>
        </section>

        {/* Section 4: Data Protection */}
        <section className="flex flex-col gap-4">
          <h2 className="font-gazpacho font-bold text-2xl text-base2">
            4. GDPR & CCPA Data Protection Rights
          </h2>
          <p>
            We want to ensure you are fully aware of all of your data protection
            rights. Every user interacting with our services is fully entitled
            to the following rights:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              <strong>The right to access:</strong> You have the right to
              request copies of your personal data stored within our systems.
            </li>
            <li>
              <strong>The right to rectification:</strong> You have the right to
              request that we correct any information you believe is inaccurate
              or incomplete.
            </li>
            <li>
              <strong>The right to erasure:</strong> You have the right to
              request that we erase your personal data, under certain explicit
              legal conditions.
            </li>
            <li>
              <strong>The right to object to processing:</strong> You have the
              right to object to our processing of your personal data under
              standard circumstances.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
