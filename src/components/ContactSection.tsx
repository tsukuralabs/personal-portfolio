import {
  ArrowUpRightIcon,
  GithubIcon,
  LinkedinIcon,
  XIcon,
  YoutubeIcon,
} from './Icons'

const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com', icon: GithubIcon },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: LinkedinIcon },
  { name: 'YouTube', href: 'https://youtube.com', icon: YoutubeIcon },
  { name: 'X', href: 'https://x.com', icon: XIcon },
]

export function ContactSection() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080808]"
    >
      {/* Background doorway portal silhouette */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/contact-portal.jpg"
          alt="Silhouette walking toward a bright monochrome doorway portal"
          className="h-full w-full object-cover object-right opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/88 via-46% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/75 via-transparent to-[#080808]/70" />
      </div>

      {/* Main Content + Footer Bar */}
      <div className="relative z-10 flex min-h-[460px] flex-col justify-between px-7 pt-24 pb-8 sm:px-14 lg:px-20">
        <div />

        <div className="my-auto max-w-lg py-10">
          <h2 className="mb-10 text-3xl leading-[1.18] font-medium tracking-[-0.02em] text-white sm:text-4xl lg:text-[42px]">
            Let&apos;s create
            <br />
            something{' '}
            <span className="text-[#7bc9a4]">extraordinary</span>
            <br />
            together.
          </h2>

          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-neutral-300 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7bc9a4]/60 hover:text-[#7bc9a4]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              )
            })}
          </div>
        </div>

        {/* Bottom Copyright & Back-to-top Arrow */}
        <div className="flex items-center justify-between pt-12">
          <p className="text-[11px] tracking-wide text-neutral-500">
            © 2026 Rohit Singh. &nbsp; Built with curiosity.
          </p>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            aria-label="Back to top"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#7bc9a4]/45 bg-[#0e1411]/80 text-[#7bc9a4] transition-all duration-200 hover:border-[#7bc9a4] hover:bg-[#7bc9a4]/15"
          >
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
