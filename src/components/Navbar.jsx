import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const LOGO_URL =
  'https://cdn.prod.website-files.com/68f24c8a82dcfe5c619e3ccb/68f73ceb9d13fb2cbccb9b70_final%20logo.svg'

const navItems = [
  {
    label: 'Features',
    dropdown: [
      { label: 'AI Note Taker', to: '/ai-note-taker' },
      { label: 'AI Treatment Planner', to: '/ai-treatment-planner' },
      { label: 'AI Progress Tracker', to: '/ai-progress-tracker' },
      { label: 'Alliance Genie\u2122', to: '/alliance-genie' },
      { label: 'Mentalyc & EHR', to: '/ehr-integration' },
    ],
  },
  {
    label: 'Resources',
    dropdown: [
      { label: 'Blog', href: 'https://www.mentalyc.com/blog/' },
      { label: 'Worksheets and Cheatsheets', to: '/worksheets-and-cheatsheets' },
      { label: 'ICD-10 Codes', to: '/icd-10-codes' },
      { label: 'Note Examples', to: '/note-examples' },
      { label: 'Help and Contact', to: '/help-and-contact' },
      { label: 'ROI Calculator', to: '/roi-calculator' },
    ],
  },
  { label: 'Security', to: '/security' },
  { label: 'Group Practice', to: '/group-practice' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Reviews', to: '/customer-success-stories' },
]

function NavLink({ item }) {
  return item.to ? (
    <Link to={item.to} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200">
      {item.label}
    </Link>
  ) : (
    <a href={item.href} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200">
      {item.label}
    </a>
  )
}

function DesktopDropdown({ item }) {
  const [open, setOpen] = useState(false)
  const timeoutRef = useRef(null)
  const ref = useRef(null)

  const handleEnter = () => {
    clearTimeout(timeoutRef.current)
    setOpen(true)
  }

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150)
  }

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        className={cn(
          'flex items-center gap-1 text-sm font-medium text-black hover:text-[#4d65ff] transition-colors duration-200',
        )}
      >
        {item.label}
        <ChevronDown
          size={14}
          className={cn(
            'transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>

      <div
        className={cn(
          'absolute top-full left-0 pt-2 z-50 transition-all duration-200',
          open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1',
        )}
      >
        <div className="min-w-[220px] rounded-lg bg-white shadow-lg ring-1 ring-black/5 py-1">
          {item.dropdown.map((sub) => (
            <NavLink key={sub.label} item={sub} />
          ))}
        </div>
      </div>
    </div>
  )
}

function DesktopNavItem({ item }) {
  if (item.dropdown) {
    return <DesktopDropdown item={item} />
  }

  return (
    <Link
      to={item.to}
      className="text-sm font-medium text-black hover:text-[#4d65ff] transition-colors duration-200"
    >
      {item.label}
    </Link>
  )
}

function MobileDropdown({ item, onNavigate }) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-3 text-base font-medium text-black"
      >
        {item.label}
        <ChevronDown
          size={16}
          className={cn(
            'transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>
      <div
        className={cn(
          'overflow-hidden transition-all duration-200',
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <div className="pl-4 pb-2">
          {item.dropdown.map((sub) =>
            sub.to ? (
              <Link
                key={sub.label}
                to={sub.to}
                onClick={onNavigate}
                className="block py-2 text-sm text-gray-600 hover:text-[#4d65ff] transition-colors duration-200"
              >
                {sub.label}
              </Link>
            ) : (
              <a
                key={sub.label}
                href={sub.href}
                onClick={onNavigate}
                className="block py-2 text-sm text-gray-600 hover:text-[#4d65ff] transition-colors duration-200"
              >
                {sub.label}
              </a>
            ),
          )}
        </div>
      </div>
    </div>
  )
}

function MobileNavItem({ item, onNavigate }) {
  if (item.dropdown) {
    return <MobileDropdown item={item} onNavigate={onNavigate} />
  }

  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      className="block py-3 text-base font-medium text-black hover:text-[#4d65ff] transition-colors duration-200"
    >
      {item.label}
    </Link>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#dadada]">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <div className="flex h-[72px] items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0" onClick={closeMobile}>
            <img src={LOGO_URL} alt="Mentalyc" className="h-8" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <DesktopNavItem key={item.label} item={item} />
            ))}
          </div>

          {/* Desktop right side */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="https://app.mentalyc.com/login"
              className="text-sm font-medium text-black hover:text-[#4d65ff] transition-colors duration-200"
            >
              Login
            </a>
            <a
              href="https://www.app.mentalyc.com/register"
              className="inline-flex items-center justify-center rounded-[999px] bg-[#4d65ff] px-[1.4rem] py-[0.6rem] text-sm font-semibold text-white hover:bg-[#3b51e0] transition-colors duration-200"
            >
              Try For Free
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 -mr-2 text-black"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'lg:hidden overflow-y-auto bg-white border-t border-[#dadada] transition-all duration-200',
          mobileOpen ? 'max-h-[calc(100vh-72px)] opacity-100' : 'max-h-0 opacity-0 border-t-0',
        )}
      >
        <div className="mx-auto max-w-[1280px] px-5 pb-6">
          {navItems.map((item) => (
            <MobileNavItem key={item.label} item={item} onNavigate={closeMobile} />
          ))}

          <div className="mt-4 flex flex-col gap-3 border-t border-[#dadada] pt-4">
            <a
              href="https://app.mentalyc.com/login"
              onClick={closeMobile}
              className="text-base font-medium text-black hover:text-[#4d65ff] transition-colors duration-200"
            >
              Login
            </a>
            <a
              href="https://www.app.mentalyc.com/register"
              onClick={closeMobile}
              className="inline-flex items-center justify-center rounded-[999px] bg-[#4d65ff] px-[1.4rem] py-[0.6rem] text-base font-semibold text-white hover:bg-[#3b51e0] transition-colors duration-200 text-center"
            >
              Try For Free
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
