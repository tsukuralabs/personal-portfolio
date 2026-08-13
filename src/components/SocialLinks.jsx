import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const socialLinks = [
  {
    href: "https://github.com/tsukuralabs",
    icon: <FaGithub className="text-gray-300 text-4xl" />,
    label: "GitHub Profile",
  },
  {
    href: "https://www.linkedin.com/in/rohitsingh1912/",
    icon: <FaLinkedin className="text-blue-500 text-4xl" />,
    label: "LinkedIn Profile",
  },
  {
    href: "https://leetcode.com/u/iknowrohit19/",
    icon: <SiLeetcode className="text-yellow-400 text-4xl" />,
    label: "LeetCode Profile",
  },
];

const SocialLinks = () => (
  <div className="flex gap-4 mt-8 text-2xl">
    {socialLinks.map(({ href, icon, label }) => (
      <a
        key={href}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className="transition-transform duration-200 hover:scale-110"
      >
        {icon}
      </a>
    ))}
  </div>
);

export default SocialLinks;
