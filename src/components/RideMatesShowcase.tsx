import { PinIcon } from './Icons'

export function RideMatesShowcase() {
  return (
    <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden py-6 sm:min-h-[440px]">
      {/* Subtle Concentric Orbital Rings */}
      <div
        className="pointer-events-none absolute -right-24 h-[500px] w-[500px] rounded-full border border-white/[0.06]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 h-[370px] w-[370px] rounded-full border border-[#7bc9a4]/10"
        aria-hidden="true"
      />

      {/* Ambient Mint Pin Icon */}
      <div className="pointer-events-none absolute top-10 left-8 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#7bc9a4]/35 bg-[#0e1411]/90 text-[#7bc9a4] shadow-[0_0_20px_rgba(123,201,164,0.2)] sm:left-16">
        <PinIcon className="h-4 w-4" />
      </div>

      {/* Tilted Dual Phone Mockups */}
      <div className="relative flex items-center justify-center gap-4 sm:gap-6">
        {/* Left Phone: Discover Your Next Journey */}
        <div className="relative h-[330px] w-[162px] -rotate-6 overflow-hidden rounded-[26px] border border-white/15 bg-[#101010] shadow-2xl shadow-black/80 sm:h-[365px] sm:w-[178px]">
          <img
            src="/images/mountain-trek.jpg"
            alt="Mountain landscape inside RideMates onboarding screen"
            className="absolute inset-0 h-full w-full object-cover opacity-55 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/85 via-transparent to-[#0d0d0d]/95" />

          {/* Status Notch */}
          <div className="relative z-10 flex items-center justify-between px-4 pt-3 text-[8px] text-neutral-400">
            <span>9:41</span>
            <div className="h-2.5 w-10 rounded-full bg-black/90" />
            <span>5G</span>
          </div>

          <div className="relative z-10 flex h-[calc(100%-24px)] flex-col justify-between p-4">
            <div className="pt-8">
              <p className="text-[17px] leading-tight font-medium tracking-tight text-white">
                Discover
                <br />
                Your Next Journey
              </p>
            </div>

            <div className="pb-3">
              <div className="mx-auto w-fit rounded-full border border-[#7bc9a4]/40 bg-[#7bc9a4]/20 px-5 py-1.5 text-[10px] font-medium text-[#d7f5e6] backdrop-blur-sm">
                Get Started
              </div>
            </div>
          </div>
        </div>

        {/* Right Phone: Discover Feed */}
        <div className="relative h-[310px] w-[152px] translate-y-8 -rotate-6 overflow-hidden rounded-[24px] border border-white/15 bg-[#121212] shadow-2xl shadow-black/80 sm:h-[340px] sm:w-[168px]">
          <div className="flex h-full flex-col p-3.5">
            {/* Header */}
            <div className="mb-3 flex items-center justify-between pt-2">
              <span className="text-xs font-medium text-white">Discover</span>
              <span className="h-4 w-4 rounded-full border border-white/20 bg-white/10" />
            </div>

            {/* Filter Chips */}
            <div className="mb-3 flex items-center gap-1.5 text-[8px]">
              <span className="rounded-full bg-[#7bc9a4]/25 px-2 py-0.5 text-[#a8e2c5]">
                Rides
              </span>
              <span className="rounded-full border border-white/10 px-2 py-0.5 text-neutral-400">
                Groups
              </span>
              <span className="rounded-full border border-white/10 px-2 py-0.5 text-neutral-400">
                Events
              </span>
            </div>

            {/* Featured Trek Card */}
            <div className="relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0b]">
              <img
                src="/images/blog-japan.jpg"
                alt="Himalayan Trek"
                className="h-full w-full object-cover opacity-75 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-2.5">
                <div>
                  <p className="text-[11px] font-medium text-white">
                    Himalayan Trek
                  </p>
                  <p className="text-[8px] text-neutral-400">12 Dec • 6 AM</p>
                </div>
                <span className="rounded-full bg-[#7bc9a4] px-2.5 py-0.5 text-[8px] font-semibold text-[#08100c]">
                  Join
                </span>
              </div>
            </div>

            {/* Secondary Mini Card */}
            <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2">
              <div>
                <p className="text-[9px] font-medium text-neutral-200">
                  Coastal Ride
                </p>
                <p className="text-[8px] text-neutral-500">8 riders</p>
              </div>
              <span className="h-2 w-2 rounded-full bg-[#7bc9a4]/70" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
