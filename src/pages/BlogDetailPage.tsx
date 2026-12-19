import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeftIcon } from '../components/Icons'
import { JOURNAL_ARTICLES } from '../data/portfolioData'

export function BlogDetailPage() {
  const { articleId } = useParams<{ articleId: string }>()
  const article = JOURNAL_ARTICLES.find((item) => item.id === articleId)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [articleId])

  if (!article) {
    return (
      <section className="flex min-h-screen flex-col items-start justify-center bg-[#080808] px-7 py-24 sm:px-14 lg:px-20">
        <Link
          to="/#blog"
          className="mb-8 inline-flex items-center gap-2 text-xs text-neutral-400 transition-colors hover:text-[#7bc9a4]"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>Back to Journal</span>
        </Link>
        <h1 className="mb-3 text-3xl font-medium text-white">
          Article not found
        </h1>
        <p className="text-sm text-neutral-400">
          The journal article you are looking for does not exist.
        </p>
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-[#080808] px-7 pt-24 pb-24 sm:px-14 lg:px-20 lg:py-20">
      <article className="mx-auto max-w-3xl">
        <Link
          to="/#blog"
          className="mb-10 inline-flex items-center gap-2 text-xs text-neutral-400 transition-colors hover:text-[#7bc9a4]"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          <span>Back to Journal</span>
        </Link>

        <div className="mb-4 flex items-center gap-3 text-xs text-neutral-500">
          <span>{article.date}</span>
          <span aria-hidden="true">•</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="mb-8 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
          {article.title}
        </h1>

        <div className="mb-8 aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-[#0e0e0e]">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover grayscale contrast-110"
          />
        </div>

        <p className="mb-6 text-base leading-relaxed text-neutral-200 sm:text-lg">
          {article.excerpt}
        </p>

        <div className="space-y-5 text-sm leading-relaxed text-neutral-400 sm:text-base">
          {article.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </section>
  )
}
