import { Link } from 'react-router-dom'
import { PROJECTS } from '../data/portfolioData'
import { ArrowRightIcon, CheckCircleIcon } from './Icons'
import { RideMatesShowcase } from './RideMatesShowcase'

export function FeaturedSection() {
  const featured = PROJECTS[0]

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#080808] px-7 py-24 sm:px-14 lg:px-20 lg:py-28">
      <div className="pointer-events-none absolute -top-20 right-10 h-80 w-80 rounded-full bg-[#7bc9a4]/[0.04] blur-3xl" />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-4 flex items-center gap-2 text-xs font-medium tracking-wide text-[#7bc9a4]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#7bc9a4]"
              aria-hidden="true"
            />
            <span>Featured</span>
          </p>

          <h2 className="mb-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {featured.title}
          </h2>

          <p className="mb-6 text-sm leading-relaxed text-neutral-300 sm:text-base">
            {featured.headline}
          </p>

          <ul className="mb-8 space-y-2.5">
            {featured.highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-xs text-neutral-300 sm:text-sm"
              >
                <CheckCircleIcon className="h-4 w-4 shrink-0 text-[#7bc9a4]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link
            to={`/projects/${featured.id}`}
            className="group inline-flex items-center gap-2 rounded-full border border-[#7bc9a4]/45 bg-[#0e1411]/60 px-5 py-2.5 text-xs font-medium text-white transition-all duration-300 hover:border-[#7bc9a4] hover:bg-[#7bc9a4]/15"
          >
            <span>View Project</span>
            <ArrowRightIcon className="h-3.5 w-3.5 text-[#7bc9a4] transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="lg:col-span-7">
          <RideMatesShowcase />
        </div>
      </div>
    </section>
  )
}
