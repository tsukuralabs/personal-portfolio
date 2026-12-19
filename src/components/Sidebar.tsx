import { NAV_ITEMS } from '../data/portfolioData'
import { BrandLogo, GithubIcon, LinkedinIcon, XIcon } from './Icons'

interface SidebarProps {
  activeSection: string
  onNavigate: (sectionId: string) => void
}

const SIDEBAR_SOCIALS = [
  { name: 'GitHub', href: 'https://github.com', icon: GithubIcon },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: LinkedinIcon },
  { name: 'X', href: 'https://x.com', icon: XIcon },
]

export function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  return (
    <>
      {/* Desktop Vertical Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-24 flex-col justify-between border-r border-white/[0.08] bg-[#080808]/95 backdrop-blur-sm md:flex lg:w-28">
        <div className="flex justify-center pt-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('home')
            }}
            className="text-[#7bc9a4] transition-opacity hover:opacity-80"
            aria-label="Rohit Singh Home"
          >
            <BrandLogo className="h-7 w-7" />
          </a>
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex flex-1 flex-col justify-center px-6 lg:px-7"
        >
          <ul className="space-y-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.id)
                    }}
                    className={`relative flex items-center text-[13px] tracking-wide transition-colors duration-200 ${
                      isActive
                        ? 'font-medium text-[#7bc9a4]'
                        : 'text-neutral-500 hover:text-neutral-200'
                    }`}
                  >
                    {isActive && (
                      <span
                        className="absolute -left-3.5 h-1.5 w-1.5 rounded-full bg-[#7bc9a4]"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Bottom Sidebar Social Icons */}
        <div className="flex items-center justify-center gap-3.5 pb-7">
          {SIDEBAR_SOCIALS.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="text-neutral-500 transition-colors hover:text-[#7bc9a4]"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            )
          })}
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-white/[0.08] bg-[#080808]/90 px-5 py-3.5 backdrop-blur-md md:hidden">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('home')
          }}
          className="text-[#7bc9a4]"
          aria-label="Rohit Singh Home"
        >
          <BrandLogo className="h-6 w-6" />
        </a>

        <nav aria-label="Mobile navigation">
          <ul className="flex items-center gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.id)
                    }}
                    className={`text-xs transition-colors ${
                      isActive
                        ? 'font-medium text-[#7bc9a4]'
                        : 'text-neutral-500 hover:text-neutral-200'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>
    </>
  )
}
