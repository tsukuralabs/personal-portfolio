import React from "react";

export default function AboutMe() {
  return (
    <div className="bg-[#0B0F19] px-4 py-20 text-white">
      <div className="mx-auto max-w-3xl">
        {/* Section label — matches Projects section */}
        <div className="mb-14 flex items-center gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8B04B]">
            About me
          </span>
          <div className="h-px flex-1 bg-[#20283c]" />
        </div>

        <h2 className="mb-4 text-xl font-semibold text-[#F3F5F9]">Who I am</h2>

        <p className="text-lg leading-relaxed text-[#8B93A7]">
          Hi, I'm{" "}
          <span className="font-semibold text-[#F3F5F9]">Rohit Singh</span>, a{" "}
          <span className="font-semibold text-[#E8B04B]">
            Full-Stack Developer
          </span>{" "}
          with a strong interest in building scalable web and mobile
          applications. I enjoy solving real-world problems, learning new
          technologies, and turning ideas into products that people can use
          every day.
          <br />
          <br />I believe in writing clean, maintainable code, continuously
          improving my skills, and taking ownership of the products I build.
          Whether I'm developing user interfaces, designing backend APIs, or
          deploying applications to the cloud, I focus on creating reliable and
          intuitive experiences.
          {/* Outside of software development, I'm passionate about learning
          system design, cloud technologies, AI, and cybersecurity. My goal is
          to grow as a software engineer, contribute to impactful products,
          and keep challenging myself with new technologies and real-world
          engineering problems. */}
        </p>
      </div>
    </div>
  );
}
