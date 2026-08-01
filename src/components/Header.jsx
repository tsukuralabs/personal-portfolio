import React from "react";

// const navLinks = [
//   { label: "ABOUT", id: "about" },
//   { label: "PROJECTS", id: "projects" },
//   { label: "SKILLS", id: "skills" },
//   { label: "EDUCATION", id: "education" },
// ];

export default function Header() {
  // const scrollToSection = (e, id) => {
  //   e.preventDefault();
  //   document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  // };

  return (
    <header className="flex items-center justify-between bg-transparent px-6 py-6 text-white md:px-12">
      {/* <div className="text-2xl font-bold text-[#E8B04B]">ROHIT SINGH</div> */}

      {/* <nav className="space-x-6 text-sm font-medium md:text-base">
        {navLinks.map(({ label, id }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => scrollToSection(e, id)}
            className="text-[#8B93A7] transition-colors hover:text-[#E8B04B]"
          >
            {label}
          </a>
        ))}
      </nav> */}
    </header>
  );
}
