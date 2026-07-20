// "use client";
// const Contact = () => {
//   const handleSubmission = () => {
//     return;
//   };
//   return (
//     <>
//       <div className="hero-content bg-base w-full h-auto flex items-center justify-center gap-5">
//         <div className="content-box p-5 ml-9">
//           <div className="heading">
//             <h1 className="font-gazpacho font-bold text-[34px] text-base2 mt-2">
//               Curious about the details?
//             </h1>
//           </div>
//           <div className="hero-para text-xl">
//             <p className="font-medium">Ask us anything...</p>
//           </div>
//           <div className="map mt-6">
//             <h3 className="font-bold text-accent text-[18px]">
//               To find us on map:
//             </h3>
//             <iframe
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1398041.1378619722!2d8.224118950000001!3d46.8131873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c64ef6f596d61%3A0x5c56b5110fcb7b15!2sSwitzerland!5e0!3m2!1sen!2sin!4v1783162641268!5m2!1sen!2sin"
//               width="400"
//               height="300"
//               style={{ border: 0 }}
//               allowFullScreen
//               loading="lazy"
//               referrerPolicy="strict-origin-when-cross-origin"
//             ></iframe>
//           </div>
//         </div>
//         <div className="form-content flex flex-col gap-10 pr-5">
//           <div className="our-contact-info flex justify-between px-15 gap-4">
//             <div className="our-email w-[80%]">
//               <h3 className="font-bold text-accent text-[18px]">
//                 Contact Info :{" "}
//               </h3>
//               <p>Email: hangernest@gmail.com</p>
//               <p>Phone: +91 123456789</p>
//             </div>
//             <div className="our-addr">
//               <h3 className="font-bold text-accent text-[18px]">
//                 Address Info :{" "}
//               </h3>
//               <p className="text-pretty">
//                 Lorem ipsum dolor sit amet, consectetur adipisicing elit ullam.
//               </p>
//             </div>
//           </div>
//           <form
//             onSubmit={handleSubmission}
//             className="flex flex-col items-center justify-center gap-3"
//           >
//             <input
//               type="email"
//               name="email"
//               id="email"
//               placeholder="eg. abc@gmail.com"
//             />
//             <div className="phone-box flex items-center">
//               <input
//                 type="text"
//                 value="+91"
//                 className="prefix-input"
//                 disabled
//               />
//               <input
//                 type="tel"
//                 name="ph-num"
//                 id="number"
//                 placeholder="1234567890"
//                 className="main-phone-input"
//               />
//             </div>
//             <textarea
//               name="message"
//               id="message"
//               placeholder="Anything to ask..."
//             ></textarea>
//             <button className="border-2 rounded-full self-end text-[18px] mt-6 mr-15 py-[0.6rem] px-7 font-bold text-base bg-accent cursor-pointer">
//               Send Us
//             </button>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Contact;

"use client";

const Contact = () => {
  const handleSubmission = (e) => {
    e.preventDefault();
    return;
  };

  return (
    <>
      {/* Root Layout Container: Vertical column layout on mobile, splits side-by-side on large screens */}
      <div className="hero-content bg-base w-full h-auto flex flex-col lg:flex-row items-start justify-center gap-10 lg:gap-16 px-4 md:px-12 lg:px-20 py-12">
        {/* Left Section: Content Box (Heading and Map) */}
        <div className="content-box w-full lg:w-1/2 p-0 lg:p-5 lg:ml-9 flex flex-col gap-4">
          <div className="heading">
            <h1 className="font-gazpacho font-bold text-3xl sm:text-4xl text-base2 mt-2">
              Curious about the details?
            </h1>
          </div>
          <div className="hero-para text-xl">
            <p className="font-medium">Ask us anything...</p>
          </div>

          {/* Map Container: Dynamic wrapper prevents hardcoded iframe dimensions from clipping on mobile viewports */}
          <div className="map mt-6 w-full">
            <h3 className="font-bold text-accent text-[18px] mb-2">
              To find us on map:
            </h3>
            <div className="relative w-full max-w-100 h-75 rounded-sm overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1398041.1378619722!2d8.224118950000001!3d46.8131873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c64ef6f596d61%3A0x5c56b5110fcb7b15!2sSwitzerland!5e0!3m2!1sen!2sin!4v1783162641268!5m2!1sen!2sin"
                className="absolute top-0 left-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Right Section: Form Content (Info grids and unmodified form elements) */}
        <div className="form-content w-full lg:w-1/2 flex flex-col gap-10 lg:pr-5">
          {/* Info Columns: Switches from side-by-side to vertical layout on tiny screens */}
          <div className="our-contact-info flex flex-col sm:flex-row justify-between gap-6">
            <div className="our-email w-full sm:w-[80%]">
              <h3 className="font-bold text-accent text-[18px]">
                Contact Info :{" "}
              </h3>
              <p>Email: hangernest@gmail.com</p>
              <p>Phone: +91 123456789</p>
            </div>
            <div className="our-addr w-full">
              <h3 className="font-bold text-accent text-[18px]">
                Address Info :{" "}
              </h3>
              <p className="text-pretty">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit ullam.
              </p>
            </div>
          </div>

          {/* Form Element: All input tags and classes preserved exactly as you set them */}
          <form
            onSubmit={handleSubmission}
            className="flex flex-col items-center justify-center gap-3 w-full"
          >
            <input
              type="email"
              name="email"
              id="email"
              placeholder="eg. abc@gmail.com"
            />
            <div className="phone-box flex items-center">
              <input
                type="text"
                value="+91"
                className="prefix-input"
                disabled
              />
              <input
                type="tel"
                name="ph-num"
                id="number"
                placeholder="1234567890"
                className="main-phone-input"
              />
            </div>
            <textarea
              name="message"
              id="message"
              placeholder="Anything to ask..."
            ></textarea>

            {/* Submit Button: Layout balances down to center on tiny screen widths */}
            <button className="border-2 rounded-full self-center sm:self-end text-[18px] mt-6 sm:mr-15 py-[0.6rem] px-7 font-bold text-base bg-accent cursor-pointer">
              Send Us
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Contact;
