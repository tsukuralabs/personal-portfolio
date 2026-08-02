// import {
//   FaHtml5,
//   FaCss3Alt,
//   FaReact,
//   FaJsSquare,
//   FaNodeJs,
//   FaBootstrap,
//   FaAws,
//   FaGlobe,
// } from "react-icons/fa";

// import {
//   SiTailwindcss,
//   SiMongodb,
//   SiExpress,
//   SiMongoose,
//   SiFirebase,
//   SiReact,
//   SiXcode,
// } from "react-icons/si";

// const skills = [
//   // Frontend
//   { name: "HTML", icon: <FaHtml5 className="text-4xl text-[#E8B04B]" /> },
//   { name: "CSS", icon: <FaCss3Alt className="text-4xl text-[#E8B04B]" /> },
//   {
//     name: "JavaScript",
//     icon: <FaJsSquare className="text-4xl text-[#E8B04B]" />,
//   },
//   { name: "React.js", icon: <FaReact className="text-4xl text-[#E8B04B]" /> },
//   {
//     name: "React Native",
//     icon: <SiReact className="text-4xl text-[#E8B04B]" />,
//   },
//   {
//     name: "Tailwind CSS",
//     icon: <SiTailwindcss className="text-4xl text-[#E8B04B]" />,
//   },
//   // {
//   //   name: "Bootstrap",
//   //   icon: <FaBootstrap className="text-purple-500 text-4xl" />,
//   // },

//   // Backend
//   { name: "Node.js", icon: <FaNodeJs className="text-4xl text-[#E8B04B]" /> },
//   {
//     name: "Express.js",
//     icon: <SiExpress className="text-4xl text-[#E8B04B]" />,
//   },
//   { name: "MongoDB", icon: <SiMongodb className="text-4xl text-[#E8B04B]" /> },
//   {
//     name: "Mongoose",
//     icon: <SiMongoose className="text-4xl text-[#E8B04B]" />,
//   },
//   // { name: "NoSQL", icon: <SiMongodb className="text-green-600 text-4xl" /> },

//   // Mobile
//   { name: "Xcode", icon: <SiXcode className="text-4xl text-[#E8B04B]" /> },

//   // Cloud & Services
//   {
//     name: "Firebase",
//     icon: <SiFirebase className="text-4xl text-[#E8B04B]" />,
//   },
//   {
//     name: "Firebase Push Notifications",
//     icon: <SiFirebase className="text-4xl text-[#E8B04B]" />,
//   },
//   {
//     name: "Firebase Authentication",
//     icon: <SiFirebase className="text-4xl text-[#E8B04B]" />,
//   },
//   { name: "AWS EC2", icon: <FaAws className="text-4xl text-[#E8B04B]" /> },
//   { name: "AWS S3", icon: <FaAws className="text-4xl text-[#E8B04B]" /> },

//   // Deployment
//   // {
//   //   name: "Frontend Deployment",
//   //   icon: <FaAws className="text-orange-400 text-4xl" />,
//   // },
//   {
//     name: "Backend Deployment",
//     icon: <FaAws className="text-4xl text-[#E8B04B]" />,
//   },

//   // APIs & Integrations
//   // {
//   //   name: "OpenAI API",
//   //   icon: <FaJsSquare className="text-green-400 text-4xl" />,
//   // },
//   // {
//   //   name: "Language Translation APIs",
//   //   icon: <FaJsSquare className="text-blue-400 text-4xl" />,
//   // },
//   // {
//   //   name: "ElevenLabs TTS",
//   //   icon: <FaJsSquare className="text-purple-400 text-4xl" />,
//   // },
//   // {
//   //   name: "Speech-to-Text APIs",
//   //   icon: <FaJsSquare className="text-pink-400 text-4xl" />,
//   // },

//   // Payments
//   {
//     name: "Razorpay Integration",
//     icon: <FaJsSquare className="text-4xl text-[#E8B04B]" />,
//   },

//   // DevOps
//   {
//     name: "Domain & DNS Management",
//     icon: <FaGlobe className="text-4xl text-[#E8B04B]" />,
//   },
// ];

// export default function Skills() {
//   return (
//     <div className="flex flex-col items-center bg-[#0B0F19] px-4 py-20 text-white">
//       {/* Title Section */}
//       <div className="mb-14 flex w-full max-w-5xl items-center gap-4">
//         <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8B04B]">
//           Skills
//         </span>
//         <div className="h-px flex-1 bg-[#20283c]" />
//       </div>

//       <div className="flex max-w-5xl flex-wrap justify-center gap-6">
//         {skills.map((skill, index) => (
//           <div
//             key={index}
//             className="flex h-36 w-36 flex-col items-center justify-center rounded-2xl border border-[#20283c] bg-[#111827] px-6 py-4 transition-colors duration-300 hover:border-[#3a4560]"
//           >
//             {skill.icon}
//             <p className="mt-2 text-center text-sm text-[#8B93A7]">
//               {skill.name}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJsSquare,
  FaNodeJs,
  FaAws,
  FaGlobe,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiMongoose,
  SiFirebase,
  SiReact,
  SiXcode,
} from "react-icons/si";

const ICON_CLASS = "text-4xl text-[#E8B04B]";

const skillGroups = [
  {
    title: "Frontend Web",
    skills: [
      { name: "HTML", icon: <FaHtml5 className={ICON_CLASS} /> },
      { name: "CSS", icon: <FaCss3Alt className={ICON_CLASS} /> },
      { name: "JavaScript", icon: <FaJsSquare className={ICON_CLASS} /> },
      { name: "React.js", icon: <FaReact className={ICON_CLASS} /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className={ICON_CLASS} /> },
    ],
  },
  {
    title: "Mobile Dev",
    skills: [
      { name: "React Native", icon: <SiReact className={ICON_CLASS} /> },
      { name: "Xcode", icon: <SiXcode className={ICON_CLASS} /> },
      {
        name: "Firebase Push Notifications",
        icon: <SiFirebase className={ICON_CLASS} />,
      },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className={ICON_CLASS} /> },
      { name: "Express.js", icon: <SiExpress className={ICON_CLASS} /> },
      { name: "MongoDB", icon: <SiMongodb className={ICON_CLASS} /> },
      { name: "Mongoose", icon: <SiMongoose className={ICON_CLASS} /> },
      { name: "Firebase", icon: <SiFirebase className={ICON_CLASS} /> },
      {
        name: "Firebase Authentication",
        icon: <SiFirebase className={ICON_CLASS} />,
      },
      { name: "AWS EC2", icon: <FaAws className={ICON_CLASS} /> },
      { name: "AWS S3", icon: <FaAws className={ICON_CLASS} /> },
      { name: "Backend Deployment", icon: <FaAws className={ICON_CLASS} /> },
      {
        name: "Razorpay Integration",
        icon: <FaJsSquare className={ICON_CLASS} />,
      },
      {
        name: "Domain & DNS Management",
        icon: <FaGlobe className={ICON_CLASS} />,
      },
    ],
  },
];

export default function Skills() {
  return (
    <div className="flex flex-col items-center bg-[#0B0F19] px-4 py-20 text-white">
      {/* Title Section */}
      <div className="mb-14 flex w-full max-w-5xl items-center gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8B04B]">
          Skills
        </span>
        <div className="h-px flex-1 bg-[#20283c]" />
      </div>

      <div className="flex w-full max-w-5xl flex-col gap-14">
        {skillGroups.map((group) => (
          <div key={group.title}>
            {/* Sub-section header */}
            <div className="mb-6 flex items-center gap-4">
              <h3 className="text-lg font-semibold text-gray-100">
                {group.title}
              </h3>
              <div className="h-px flex-1 bg-[#20283c]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8B93A7]">
                {String(group.skills.length).padStart(2, "0")} skills
              </span>
            </div>

            {/* Skill cards */}
            <div className="flex flex-wrap gap-6">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex h-36 w-36 flex-col items-center justify-center rounded-2xl border border-[#20283c] bg-[#111827] px-6 py-4 transition-colors duration-300 hover:border-[#3a4560]"
                >
                  {skill.icon}
                  <p className="mt-2 text-center text-sm text-[#8B93A7]">
                    {skill.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
