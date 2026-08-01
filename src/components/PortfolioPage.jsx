// import React from "react";
// import Header from "./Header";
// import { HiOutlineDownload, HiOutlineUser } from "react-icons/hi";
// import SocialLinks from "./SocialLinks";

// export default function PortfolioPage() {
//   return (
//     <div className="min-h-screen bg-[#0B0F19] font-sans text-white">
//       {/* <Header /> */}

//       <main className="px-4 py-16">
//         <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
//           <div className="text-left">
//             <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8B04B]">
//               Hello, I'm
//             </span>

//             <h1 className="mt-3 text-3xl font-bold leading-tight text-[#F3F5F9] md:text-5xl">
//               Rohit Singh
//               <br />
//               <span className="text-[#8B93A7]">Student Software</span>
//               <br />
//               <span className="text-[#8B93A7]">Engineer.</span>
//             </h1>

//             <SocialLinks />

//             <div className="mt-8 flex gap-4">
//               <button
//                 onClick={() =>
//                   (window.location.href = "mailto:devrohit115@gmail.com")
//                 }
//                 className="flex cursor-pointer items-center gap-2 rounded-full border border-[#E8B04B] px-6 py-2 text-sm font-medium text-[#E8B04B] transition-colors hover:bg-[#E8B04B] hover:text-[#0B0F19]"
//               >
//                 CONTACT ME <HiOutlineUser />
//               </button>
//               {/*<button className="flex items-center cursor-pointer gap-2 rounded-full bg-[#E8B04B] px-6 py-2 text-sm font-medium text-[#0B0F19]">
//                 GET RESUME <HiOutlineDownload />
//               </button>*/}
//             </div>
//           </div>

//           <div className="mt-4 flex justify-center lg:mt-0 lg:justify-end">
//             <div className="relative">
//               <div className="absolute -inset-3 rounded-2xl border border-[#E8B04B]/30" />
//               <img
//                 src="/src/assets/Rohit_img.webp" // TODO: replace with your actual photo path
//                 alt="Rohit Singh"
//                 className="relative h-72 w-72 rounded-2xl border border-[#20283c] bg-[#111827] object-cover sm:h-80 sm:w-80"
//               />
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

import React from "react";
import Header from "./Header";
import { HiOutlineDownload, HiOutlineUser } from "react-icons/hi";
import SocialLinks from "./SocialLinks";

export default function PortfolioPage() {
  return (
    <div className="bg-[#0B0F19] font-sans text-white">
      <Header />

      <main className="px-4 py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="text-left">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8B04B]">
              Hello, I'm
            </span>

            <h1 className="mt-3 text-3xl font-bold leading-tight text-[#F3F5F9] md:text-5xl">
              Rohit Singh
              <br />
              <span className="text-[#8B93A7]">Software Engineer</span>
              <br />
              {/* <span className="text-[#8B93A7]">Engineer.</span> */}
            </h1>

            <SocialLinks />

            <div className="mt-8 flex gap-4">
              <button
                onClick={() =>
                  (window.location.href = "mailto:devrohit115@gmail.com")
                }
                className="flex cursor-pointer items-center gap-2 rounded-full border border-[#E8B04B] px-6 py-2 text-sm font-medium text-[#E8B04B] transition-colors hover:bg-[#E8B04B] hover:text-[#0B0F19]"
              >
                CONTACT ME <HiOutlineUser />
              </button>
              {/*<button className="flex items-center cursor-pointer gap-2 rounded-full bg-[#E8B04B] px-6 py-2 text-sm font-medium text-[#0B0F19]">
                GET RESUME <HiOutlineDownload />
              </button>*/}
            </div>
          </div>

          <div className="mt-4 flex justify-center lg:mt-0 lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl border border-[#E8B04B]/30" />
              <img
                src="src/assets/profile-img.png" // TODO: replace with your actual photo path
                alt="Rohit Singh"
                className="relative h-72 w-72 rounded-2xl border border-[#20283c] bg-[#111827] object-cover sm:h-76 sm:w-76"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
