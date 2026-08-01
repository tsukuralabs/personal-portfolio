// const portfolio = [
//   {
//     title: "BuildersHub Tech",
//     role: "Junior React Native Developer",
//     description:
//       "A construction business platform including CRM and SalesHub modules.",
//     contribution: [
//       "Developed Estimate, Invoice, Payment, and Dashboard workflows.",
//       "Built CRM drag-and-drop sales pipeline.",
//       "Integrated 15+ REST APIs.",
//       "Collaborated with backend developers and designers.",
//     ],
//     tech: ["React Native", "Redux Toolkit", "REST API", "Firebase", "pdf-lib"],
//     img: "src/assets/images/buildershub.png",
//     link: "https://www.buildershubtech.com/",
//   },
//   {
//     title: "BuildersHub Tech Mobile App",
//     role: "Junior React Native Developer",
//     description:
//       "A construction business platform including CRM and SalesHub modules.",
//     contribution: [
//       "Developed production-ready mobile features.",
//       "Integrated backend APIs.",
//       "Improved performance and UI responsiveness.",
//       "Developed analytics dashboards using react-native-gifted-charts.",
//       "Implemented PDF generation using pdf-lib.",
//       "Published Android application.",
//     ],
//     tech: ["React Native", "Android", "Redux Toolkit", "REST API"],
//     images: [
//       "src/assets/mobile pics/img1.png",
//       "src/assets/mobile pics/img2.png",
//       "src/assets/mobile pics/img3.png",
//       "src/assets/mobile pics/img4.png",
//     ],
//     link: "https://apps.apple.com/us/app/buildershub-tech/id6761206850",
//   },
//   {
//     title: "RideMate",
//     role: "Full-Stack Engineer",
//     description:
//       "A travel and ride-sharing platform where users can discover, host, and join one-day and multi-day tours while connecting with fellow travelers.",
//     contribution: [
//       "Designed and developed the complete backend using Node.js, Express.js, and MongoDB.",
//       "Built REST APIs for authentication, rides, tours, communities, and user management.",
//       "Implemented secure JWT authentication with HTTP-only cookies.",
//       "Developed ride posting, booking, and group management features.",
//       "Integrated Redux Toolkit for state management and backend synchronization.",
//     ],
//     tech: [
//       "React Native",
//       "Node.js",
//       "Express.js",
//       "MongoDB",
//       "Redux Toolkit",
//       "JWT",
//     ],
//     images: [
//       "src/assets/rm-images/rm1.webp",
//       "src/assets/rm-images/rm2.webp",
//       "src/assets/rm-images/rm3.webp",
//       "src/assets/rm-images/rm4.webp",
//     ],
//     link: "",
//   },
// ];

// function ChevronIcon() {
//   return (
//     <svg
//       width="16"
//       height="16"
//       viewBox="0 0 16 16"
//       fill="none"
//       className="flex-none transition-transform duration-300 group-hover:rotate-180"
//     >
//       <path
//         d="M3.5 6L8 10.5L12.5 6"
//         stroke="currentColor"
//         strokeWidth="1.6"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }

// function ProjectCard({ project }) {
//   const images = project.images || (project.img ? [project.img] : []);

//   return (
//     <div
//       tabIndex={0}
//       className="group flex cursor-pointer flex-col self-start overflow-hidden rounded-2xl border border-[#20283c] bg-[#111827] outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#E8B04B]/60 hover:border-[#3a4560]"
//     >
//       {/* Image */}
//       <div className="relative h-48 w-full overflow-hidden bg-[#0c1220]">
//         <img
//           src={images[0]}
//           alt={project.title}
//           className="h-full w-full object-cover"
//         />
//         <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] uppercase tracking-wide text-[#E8B04B] backdrop-blur-sm">
//           {project.role}
//         </span>
//       </div>

//       {/* Body */}
//       <div className="flex flex-1 flex-col gap-3 p-5">
//         <h3 className="text-lg font-semibold text-[#F3F5F9]">
//           {project.title}
//         </h3>
//         <p className="text-sm text-[#8B93A7]">{project.description}</p>

//         <div className="flex flex-wrap gap-1.5">
//           {project.tech.map((t, i) => (
//             <span
//               key={i}
//               className="rounded-md border border-[#2A3348] px-2 py-1 text-[11px] text-[#9AA3B8]"
//             >
//               {t}
//             </span>
//           ))}
//         </div>

//         {/* Trigger row — reflects hover state via CSS only */}
//         <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#20283c] pt-3 text-sm font-medium text-[#E8B04B]">
//           <span className="hidden group-hover:inline group-focus-visible:inline">
//             What I worked on
//           </span>
//           <span className="group-hover:hidden group-focus-visible:hidden">
//             Hover for details
//           </span>
//           <ChevronIcon />
//         </div>

//         {/* Accordion content — animates open/closed via grid-template-rows, driven by CSS hover */}
//         <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
//           <div className="overflow-hidden">
//             <ul className="space-y-2 pt-1">
//               {project.contribution.map((c, i) => (
//                 <li
//                   key={i}
//                   className="flex gap-2 text-[13px] leading-snug text-[#C7CCD9]"
//                 >
//                   <span className="mt-[6px] h-1 w-1 flex-none rounded-full bg-[#E8B04B]" />
//                   {c}
//                 </li>
//               ))}
//             </ul>

//             {images.length > 1 && (
//               <div className="flex flex-wrap gap-2 pt-3">
//                 {images.map((src, i) => (
//                   <img
//                     key={i}
//                     src={src}
//                     alt=""
//                     className="h-14 w-14 flex-none rounded-md border border-[#2A3348] object-cover"
//                   />
//                 ))}
//               </div>
//             )}

//             {project.link && (
//               <a
//                 href={project.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#F3F5F9] underline decoration-[#2A3348] underline-offset-4 hover:decoration-[#E8B04B]"
//               >
//                 Visit project ↗
//               </a>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Projects() {
//   return (
//     <section className="min-h-screen bg-[#0B0F19] py-20 text-white">
//       <div className="mx-auto max-w-5xl px-4">
//         <div className="mb-14 flex items-center gap-4">
//           <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8B04B]">
//             Selected work
//           </span>
//           <div className="h-px flex-1 bg-[#20283c]" />
//         </div>

//         <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
//           {portfolio.map((project, idx) => (
//             <ProjectCard key={idx} project={project} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import { Link } from "react-router-dom";
import { projectData } from "../data/projectData";

function ChevronIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className="flex-none transition-transform duration-300 group-hover:rotate-180"
    >
      <path
        d="M3.5 6L8 10.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectCard({ project }) {
  const images = project.images || (project.img ? [project.img] : []);

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex flex-col self-start overflow-hidden rounded-2xl border border-[#20283c] bg-[#111827] outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#E8B04B]/60 hover:border-[#3a4560]"
    >
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-[#0c1220]">
        <img
          src={images[0]}
          alt={project.title}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] uppercase tracking-wide text-[#E8B04B] backdrop-blur-sm">
          {project.role}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold text-[#F3F5F9]">
          {project.title}
        </h3>
        <p className="text-sm text-[#8B93A7]">{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t, i) => (
            <span
              key={i}
              className="rounded-md border border-[#2A3348] px-2 py-1 text-[11px] text-[#9AA3B8]"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Preview row — quick teaser of the work; full detail is on the project page */}
        <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#20283c] pt-3 text-sm font-medium text-[#E8B04B]">
          <span className="hidden group-hover:inline group-focus-visible:inline">
            View full project
          </span>
          <span className="group-hover:hidden group-focus-visible:hidden">
            Hover for details
          </span>
          <ChevronIcon />
        </div>

        <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <ul className="space-y-2 pt-1">
              {project.contribution.slice(0, 3).map((c, i) => (
                <li
                  key={i}
                  className="flex gap-2 text-[13px] leading-snug text-[#C7CCD9]"
                >
                  <span className="mt-[6px] h-1 w-1 flex-none rounded-full bg-[#E8B04B]" />
                  {c}
                </li>
              ))}
              {project.contribution.length > 3 && (
                <li className="pl-3 text-[13px] text-[#6B7280]">
                  +{project.contribution.length - 3} more on the project page
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Projects() {
  return (
    <section className="min-h-screen bg-[#0B0F19] py-20 text-white">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-14 flex items-center gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8B04B]">
            Selected work
          </span>
          <div className="h-px flex-1 bg-[#20283c]" />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
          {projectData.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
