import { Link } from 'react-router-dom'
import { PROJECTS } from '../data/portfolioData'
import { ArrowRightIcon } from './Icons'

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080808] px-7 py-24 sm:px-14 lg:px-20 lg:py-28"
    >
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-lg font-medium tracking-tight text-neutral-100 sm:text-xl">
          Selected Projects
        </h2>

        <Link
          to={`/projects/${PROJECTS[0].id}`}
          className="group inline-flex items-center gap-1.5 text-xs text-neutral-400 transition-colors hover:text-[#7bc9a4]"
        >
          <span>View All</span>
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PROJECTS.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            data-cursor="Explore"
            className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d0e0d] text-left transition-all duration-300 hover:border-[#7bc9a4]/35 hover:bg-[#111311]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#121212]">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover grayscale contrast-110 transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="mb-1.5 text-base font-medium text-neutral-100 group-hover:text-white">
                  {project.title}
                </h3>
                <p className="mb-4 text-xs leading-relaxed text-neutral-400">
                  {project.tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-neutral-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
