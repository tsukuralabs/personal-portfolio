import {
  CodeWindowIcon,
  GamepadIcon,
  OpenBookIcon,
  RoboticsStackIcon,
} from './Icons'

const PILLARS = [
  {
    icon: CodeWindowIcon,
    lines: ['Software', 'Engineering'],
  },
  {
    icon: RoboticsStackIcon,
    lines: ['Robotics &', 'Simulation'],
  },
  {
    icon: GamepadIcon,
    lines: ['Gaming &', 'VR'],
  },
  {
    icon: OpenBookIcon,
    lines: ['Storytelling'],
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#080808]"
    >
      {/* Background workspace silhouette */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/about-workspace.jpg"
          alt="Developer workspace silhouette looking out over a misty city skyline"
          className="h-full w-full object-cover object-right opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/92 via-46% to-[#080808]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/75 via-transparent to-[#080808]/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-7 py-24 sm:px-14 lg:px-20 lg:py-32">
        <div className="max-w-xl">
          <div className="mb-5 flex items-center gap-4">
            <p className="text-xs tracking-wide text-neutral-400">About Me</p>
            <span className="h-[1px] w-24 bg-white/10" aria-hidden="true" />
          </div>

          <h2 className="mb-6 text-3xl leading-[1.18] font-medium tracking-[-0.02em] text-white sm:text-4xl lg:text-[42px]">
            A <span className="text-[#7bc9a4]">curious</span> mind
            <br />
            in an <span className="text-[#7bc9a4]">unfinished</span> world.
          </h2>

          <p className="mb-12 max-w-md text-[15px] leading-relaxed text-neutral-400">
            I build, learn, and explore — from code and robots to stories and
            human minds.
          </p>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.lines.join(' ')}
                  className="flex flex-col items-center rounded-xl border border-white/[0.08] bg-[#0e100f]/80 px-3 py-5 text-center backdrop-blur-sm transition-colors hover:border-[#7bc9a4]/30"
                >
                  <Icon className="mb-3 h-6 w-6 text-neutral-200" />
                  <p className="text-[11px] leading-snug text-neutral-400">
                    {pillar.lines.map((line, index) => (
                      <span key={line}>
                        {line}
                        {index < pillar.lines.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
