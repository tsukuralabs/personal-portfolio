import { ArrowRightIcon, MouseScrollIcon, SparkleIcon } from './Icons'

interface HeroSectionProps {
  onViewWork: () => void
  onScrollDown: () => void
}

export function HeroSection({ onViewWork, onScrollDown }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#080808]"
    >
      {/* Full-bleed high-resolution monochrome hero background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#080808]">
        <img
          src="/images/hero-space.jpg"
          alt="Explorer standing on a rocky cliff overlooking mountains beneath a glowing crescent planet"
          className="h-full w-full object-cover object-right opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 via-42% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent via-18% to-[#080808]/45" />
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#7bc9a4]/[0.04] blur-3xl" />
      </div>

      {/* Subtle top-right star sparkle */}
      <div className="pointer-events-none absolute top-10 right-10 z-10 text-white/60">
        <SparkleIcon className="h-3.5 w-3.5" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-1 flex-col justify-between px-7 pt-28 pb-10 sm:px-14 lg:px-20 lg:pt-16 lg:pb-12">
        <div />

        <div className="my-auto max-w-2xl py-10">
          <p className="mb-5 flex items-center gap-2 text-xs tracking-wide text-neutral-300">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#7bc9a4]"
              aria-hidden="true"
            />
            <span>Hi, I&apos;m Rohit Singh</span>
          </p>

          <h1 className="mb-5 text-5xl leading-[1.06] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[68px]">
            <span className="block text-white">Build. Explore.</span>
            <span className="block text-[#7bc9a4]">
              Dream.
              <span
                className="ml-2 inline-block h-[0.82em] w-[2px] animate-caret align-middle bg-[#7bc9a4]/85"
                aria-hidden="true"
              />
            </span>
          </h1>

          <p className="mb-3 flex flex-wrap items-center gap-2.5 text-sm font-medium tracking-wide text-neutral-200">
            <span>Software Engineer</span>
            <span className="text-[#7bc9a4]" aria-hidden="true">
              •
            </span>
            <span>Full-Stack Developer</span>
          </p>

          <p className="mb-9 max-w-md text-sm leading-relaxed text-neutral-400">
            Turning ideas into real-world products with code, creativity and
            curiosity.
          </p>

          <button
            type="button"
            onClick={onViewWork}
            className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#7bc9a4]/45 bg-[#0e1411]/60 px-5 py-2.5 text-xs font-medium text-white backdrop-blur-sm transition-all duration-300 hover:border-[#7bc9a4] hover:bg-[#7bc9a4]/15"
          >
            <span>Explore My Work</span>
            <ArrowRightIcon className="h-3.5 w-3.5 text-[#7bc9a4] transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onScrollDown}
            className="group inline-flex cursor-pointer items-center gap-2.5 text-xs tracking-wide text-neutral-400 transition-colors hover:text-white"
          >
            <MouseScrollIcon className="h-6 w-4 text-neutral-400 transition-colors group-hover:text-[#7bc9a4]" />
            <span>Scroll to explore</span>
          </button>
        </div>
      </div>
    </section>
  )
}
