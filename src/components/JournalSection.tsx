import { Link } from 'react-router-dom'
import { JOURNAL_ARTICLES } from '../data/portfolioData'
import { ArrowRightIcon } from './Icons'

export function JournalSection() {
  return (
    <section
      id="blog"
      className="relative border-t border-white/[0.06] bg-[#080808] px-7 py-16 sm:px-14 lg:px-20 lg:py-20"
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-medium tracking-tight text-neutral-100 sm:text-xl">
          From the Journal
        </h2>

        <Link
          to={`/blog/${JOURNAL_ARTICLES[0].id}`}
          className="group inline-flex items-center gap-1.5 text-xs text-neutral-400 transition-colors hover:text-[#7bc9a4]"
        >
          <span>View All</span>
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {JOURNAL_ARTICLES.map((article) => (
          <Link
            key={article.id}
            to={`/blog/${article.id}`}
            data-cursor="Read"
            className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d0e0d] text-left transition-all duration-300 hover:border-[#7bc9a4]/35 hover:bg-[#111311]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#121212]">
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover grayscale contrast-110 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-3 rounded-full border border-white/15 bg-[#0a0b0a]/85 px-2.5 py-0.5 text-[10px] font-medium text-neutral-200 backdrop-blur-sm">
                {article.date}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <h3 className="mb-1 text-sm leading-snug font-medium text-neutral-100 group-hover:text-white">
                {article.title}
              </h3>
              <p className="text-[11px] text-neutral-500">{article.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
