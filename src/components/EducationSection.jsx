import React from "react";
import { FaUserGraduate } from "react-icons/fa";
import "./Education.css";

const educationData = [
  {
    duration: "2023 - 2026",
    title: "Bachelor in Computer Application",
    institution: "Prayagraj State University",
    cgpa: "7.4 / 10",
  },
  {
    duration: "2019 - 2021",
    title: "HIGHER SECONDARY SCHOOL",
    institution: "Vishnu Bhagwan Public School",
  },
  // {
  //   duration: '2008 - 2018',
  //   title: 'SECONDARY SCHOOL',
  //   institution: 'Vishnu Bhagwan Public School',
  // },
];

export default function EducationSection() {
  return (
    <section className="bg-[#0B0F19] px-4 py-20 text-white">
      {/* Title Section */}
      <div className="mx-auto mb-14 flex max-w-4xl items-center gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8B04B]">
          Education
        </span>
        <div className="h-px flex-1 bg-[#20283c]" />
      </div>

      <div className="mx-auto max-w-4xl space-y-4">
        {educationData.map((edu, idx) => (
          <div
            key={idx}
            className="education-card flex items-center gap-6 rounded-2xl border border-[#20283c] bg-[#111827] p-6 transition-colors duration-300 hover:border-[#3a4560]"
          >
            <div className="flex-none text-3xl text-[#E8B04B]">
              <FaUserGraduate />
            </div>
            <div>
              <p className="mb-1 font-semibold text-[#E8B04B]">
                {edu.duration}
              </p>
              <h3 className="text-xl font-bold text-[#F3F5F9]">{edu.title}</h3>
              <p className="text-[#8B93A7]">{edu.institution}</p>
              {edu.cgpa && (
                <p className="mt-1 text-sm text-[#8B93A7]">
                  CGPA: <span className="text-[#F3F5F9]">{edu.cgpa}</span>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
