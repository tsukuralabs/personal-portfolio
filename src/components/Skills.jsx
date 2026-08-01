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
//   { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-4xl" /> },
//   { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-4xl" /> },
//   {
//     name: "JavaScript",
//     icon: <FaJsSquare className="text-yellow-400 text-4xl" />,
//   },
//   { name: "React.js", icon: <FaReact className="text-cyan-400 text-4xl" /> },
//   {
//     name: "React Native",
//     icon: <SiReact className="text-cyan-400 text-4xl" />,
//   },
//   {
//     name: "Tailwind CSS",
//     icon: <SiTailwindcss className="text-teal-400 text-4xl" />,
//   },
//   // {
//   //   name: "Bootstrap",
//   //   icon: <FaBootstrap className="text-purple-500 text-4xl" />,
//   // },

//   // Backend
//   { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-4xl" /> },
//   {
//     name: "Express.js",
//     icon: <SiExpress className="text-gray-300 text-4xl" />,
//   },
//   { name: "MongoDB", icon: <SiMongodb className="text-green-600 text-4xl" /> },
//   { name: "Mongoose", icon: <SiMongoose className="text-red-500 text-4xl" /> },
//   // { name: "NoSQL", icon: <SiMongodb className="text-green-600 text-4xl" /> },

//   // Mobile
//   { name: "Xcode", icon: <SiXcode className="text-blue-500 text-4xl" /> },

//   // Cloud & Services
//   {
//     name: "Firebase",
//     icon: <SiFirebase className="text-yellow-500 text-4xl" />,
//   },
//   {
//     name: "Firebase Push Notifications",
//     icon: <SiFirebase className="text-yellow-500 text-4xl" />,
//   },
//   {
//     name: "Firebase Authentication",
//     icon: <SiFirebase className="text-yellow-500 text-4xl" />,
//   },
//   { name: "AWS EC2", icon: <FaAws className="text-orange-400 text-4xl" /> },
//   { name: "AWS S3", icon: <FaAws className="text-orange-400 text-4xl" /> },

//   // Deployment
//   // {
//   //   name: "Frontend Deployment",
//   //   icon: <FaAws className="text-orange-400 text-4xl" />,
//   // },
//   {
//     name: "Backend Deployment",
//     icon: <FaAws className="text-orange-400 text-4xl" />,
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
//     icon: <FaJsSquare className="text-sky-400 text-4xl" />,
//   },

//   // DevOps
//   {
//     name: "Domain & DNS Management",
//     icon: <FaGlobe className="text-green-500 text-4xl" />,
//   },
// ];

// export default function Skills() {
//   return (
//     <div className="bg-[#0f172a] px-4 py-8 text-white flex flex-col items-center">
//       {/* Title Section */}
//       <div className="text-center mb-12 relative w-full max-w-7xl">
//         <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500 to-transparent absolute top-1/2 left-0 transform -translate-y-1/2"></div>
//         <h2 className="relative z-10 inline-block bg-[#1e293b] px-6 py-2 text-xl font-semibold text-purple-300 shadow-md rounded-md">
//           Skills
//         </h2>
//       </div>

//       <div className="flex flex-wrap gap-8 justify-center max-w-7xl">
//         {skills.map((skill, index) => (
//           <div
//             key={index}
//             className="bg-[#1e293b] rounded-xl shadow-md flex flex-col items-center justify-center
//                        py-4 px-12 hover:scale-105 transition-transform w-36 h-36"
//           >
//             {skill.icon}
//             <p className="mt-2 text-gray-300 text-center">{skill.name}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// import { FaHtml5, FaCss3Alt, FaReact, FaJsSquare } from "react-icons/fa";
// import { SiTypescript, SiTailwindcss } from "react-icons/si";

// const skills = [
//   { name: 'HTML', icon: <FaHtml5 className="text-orange-500 text-4xl" /> },
//   { name: 'CSS', icon: <FaCss3Alt className="text-blue-500 text-4xl" /> },
//   { name: 'JavaScript', icon: <FaJsSquare className="text-yellow-400 text-4xl" /> },
//   { name: 'React.js', icon: <FaReact className="text-cyan-400 text-4xl" /> },
//   // { name: 'TypeScript', icon: <SiTypescript className="text-blue-600 text-4xl" /> },
//   { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-teal-400 text-4xl" /> },
// ];

import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJsSquare,
  FaNodeJs,
  FaBootstrap,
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

const skills = [
  // Frontend
  { name: "HTML", icon: <FaHtml5 className="text-4xl text-[#E8B04B]" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-4xl text-[#E8B04B]" /> },
  {
    name: "JavaScript",
    icon: <FaJsSquare className="text-4xl text-[#E8B04B]" />,
  },
  { name: "React.js", icon: <FaReact className="text-4xl text-[#E8B04B]" /> },
  {
    name: "React Native",
    icon: <SiReact className="text-4xl text-[#E8B04B]" />,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-4xl text-[#E8B04B]" />,
  },
  // {
  //   name: "Bootstrap",
  //   icon: <FaBootstrap className="text-purple-500 text-4xl" />,
  // },

  // Backend
  { name: "Node.js", icon: <FaNodeJs className="text-4xl text-[#E8B04B]" /> },
  {
    name: "Express.js",
    icon: <SiExpress className="text-4xl text-[#E8B04B]" />,
  },
  { name: "MongoDB", icon: <SiMongodb className="text-4xl text-[#E8B04B]" /> },
  {
    name: "Mongoose",
    icon: <SiMongoose className="text-4xl text-[#E8B04B]" />,
  },
  // { name: "NoSQL", icon: <SiMongodb className="text-green-600 text-4xl" /> },

  // Mobile
  { name: "Xcode", icon: <SiXcode className="text-4xl text-[#E8B04B]" /> },

  // Cloud & Services
  {
    name: "Firebase",
    icon: <SiFirebase className="text-4xl text-[#E8B04B]" />,
  },
  {
    name: "Firebase Push Notifications",
    icon: <SiFirebase className="text-4xl text-[#E8B04B]" />,
  },
  {
    name: "Firebase Authentication",
    icon: <SiFirebase className="text-4xl text-[#E8B04B]" />,
  },
  { name: "AWS EC2", icon: <FaAws className="text-4xl text-[#E8B04B]" /> },
  { name: "AWS S3", icon: <FaAws className="text-4xl text-[#E8B04B]" /> },

  // Deployment
  // {
  //   name: "Frontend Deployment",
  //   icon: <FaAws className="text-orange-400 text-4xl" />,
  // },
  {
    name: "Backend Deployment",
    icon: <FaAws className="text-4xl text-[#E8B04B]" />,
  },

  // APIs & Integrations
  // {
  //   name: "OpenAI API",
  //   icon: <FaJsSquare className="text-green-400 text-4xl" />,
  // },
  // {
  //   name: "Language Translation APIs",
  //   icon: <FaJsSquare className="text-blue-400 text-4xl" />,
  // },
  // {
  //   name: "ElevenLabs TTS",
  //   icon: <FaJsSquare className="text-purple-400 text-4xl" />,
  // },
  // {
  //   name: "Speech-to-Text APIs",
  //   icon: <FaJsSquare className="text-pink-400 text-4xl" />,
  // },

  // Payments
  {
    name: "Razorpay Integration",
    icon: <FaJsSquare className="text-4xl text-[#E8B04B]" />,
  },

  // DevOps
  {
    name: "Domain & DNS Management",
    icon: <FaGlobe className="text-4xl text-[#E8B04B]" />,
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

      <div className="flex max-w-5xl flex-wrap justify-center gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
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
  );
}
