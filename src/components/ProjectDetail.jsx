import { Link, useParams } from "react-router-dom";
import { projectData } from "../data/projectData";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projectData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="min-h-screen bg-[#0B0F19] px-4 py-20 text-white">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-semibold text-[#F3F5F9]">
            Project not found
          </h1>
          <Link
            to="/"
            className="mt-6 inline-block text-sm font-medium text-[#E8B04B] underline underline-offset-4"
          >
            ← Back to projects
          </Link>
        </div>
      </section>
    );
  }

  const images = project.images || (project.img ? [project.img] : []);

  return (
    <section className="min-h-screen bg-[#0B0F19] px-4 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-1 text-sm font-medium text-[#E8B04B] hover:text-[#F3C877]"
        >
          ← Back to projects
        </Link>

        <span className="mt-4 inline-block rounded-full border border-[#2A3348] px-3 py-1 text-[11px] uppercase tracking-wide text-[#E8B04B]">
          {project.role}
        </span>

        <h1 className="mt-4 text-3xl font-bold text-[#F3F5F9] md:text-4xl">
          {project.title}
        </h1>

        <p className="mt-4 max-w-2xl text-[#8B93A7]">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t, i) => (
            <span
              key={i}
              className="rounded-md border border-[#2A3348] px-2 py-1 text-[11px] text-[#9AA3B8]"
            >
              {t}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1 rounded-full border border-[#E8B04B] px-5 py-2 text-sm font-medium text-[#E8B04B] transition-colors hover:bg-[#E8B04B] hover:text-[#0B0F19]"
          >
            Visit project ↗
          </a>
        )}

        {/* What I worked on */}
        <div className="mt-12 border-t border-[#20283c] pt-8">
          <h2 className="mb-4 text-lg font-semibold text-[#F3F5F9]">
            What I worked on
          </h2>
          <ul className="space-y-3">
            {project.contribution.map((c, i) => (
              <li key={i} className="flex items-start gap-3 text-[#C7CCD9]">
                <span className="mt-[7px] h-1 w-1 flex-none rounded-full bg-[#E8B04B]" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Full image gallery */}
        {images.length > 0 && (
          <div className="mt-12 border-t border-[#20283c] pt-8">
            <h2 className="mb-4 text-lg font-semibold text-[#F3F5F9]">
              Screenshots
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${project.title} screenshot ${i + 1}`}
                  className="w-full rounded-xl border border-[#20283c] object-cover"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
