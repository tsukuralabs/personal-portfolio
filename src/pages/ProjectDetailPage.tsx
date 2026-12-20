import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon } from '../components/Icons'
import { RideMatesShowcase } from '../components/RideMatesShowcase'
import { PROJECTS } from '../data/portfolioData'

export function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const project = PROJECTS.find((item) => item.id === projectId)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [projectId])

  if (!project) {
    return (
      <section className="flex min-h-screen flex-col items-start justify-center bg-[#080808] px-7 py-24 sm:px-14 lg:px-20">
        <Link
          to="/#projects"
          className="mb-8 inline-flex items-center gap-2 text-xs text-neutral-400 transition-colors hover:text-[#7bc9a4]"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>
        <h1 className="mb-3 text-3xl font-medium text-white">
          Project not found
        </h1>
        <p className="text-sm text-neutral-400">
          The project you are looking for does not exist.
        </p>
      </section>
    )
  }

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#080808] px-7 pt-24 pb-16 sm:px-14 lg:px-20 lg:py-20">
      <div className="pointer-events-none absolute -top-20 right-10 h-80 w-80 rounded-full bg-[#7bc9a4]/[0.04] blur-3xl" />

      <div className="w-full">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              to="/#projects"
              className="mb-8 inline-flex items-center gap-2 text-xs text-neutral-400 transition-colors hover:text-[#7bc9a4]"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span>Back to Projects</span>
            </Link>

            <p className="mb-3 flex items-center gap-2 text-xs font-medium tracking-wide text-[#7bc9a4]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#7bc9a4]"
                aria-hidden="true"
              />
              <span>Featured Project</span>
            </p>

            <h1 className="mb-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>

            <p className="mb-6 text-sm leading-relaxed text-neutral-300 sm:text-base">
              {project.headline}
            </p>

            <ul className="mb-7 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-xs text-neutral-300 sm:text-sm"
                >
                  <CheckCircleIcon className="h-4 w-4 shrink-0 text-[#7bc9a4]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mb-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1 text-xs text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#7bc9a4]/45 bg-[#0e1411]/60 px-5 py-2.5 text-xs font-medium text-white transition-all duration-300 hover:border-[#7bc9a4] hover:bg-[#7bc9a4]/15"
              >
                <span>{project.linkLabel ?? 'View Project'}</span>
                <ArrowRightIcon className="h-3.5 w-3.5 text-[#7bc9a4] transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              {project.secondaryLink && (
                <a
                  href={project.secondaryLink.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-medium text-neutral-200 transition-all duration-300 hover:border-[#7bc9a4]/50 hover:text-white"
                >
                  <span>{project.secondaryLink.label}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 text-neutral-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#7bc9a4]" />
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            {project.id === 'ridemates' ? (
              <RideMatesShowcase />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] p-3">
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-black">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover grayscale contrast-110"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
