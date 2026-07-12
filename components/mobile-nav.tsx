"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

type NavItemType = {
  label: string
  href: string
  submenu?: Array<{ label: string; href: string; soon?: boolean }>
}

const NAV_LINKS: NavItemType[] = [
  {
    label: "Product",
    href: "/#features",
    submenu: [
      { label: "Money Transfer", href: "/#features" },
      { label: "Currency Swap", href: "/#features", soon: true },
      { label: "Wallet & Portfolio", href: "/#features", soon: true },
    ],
  },
  {
    label: "How It Works",
    href: "/#how-it-works",
    submenu: [
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    label: "Company",
    href: "/about",
    submenu: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Our Team", href: "/team" },
    ],
  },
]

const NAV_STYLE = {
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  background: "rgba(245,244,240,0.30)",
  boxShadow: "0 8px 32px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.06)",
} as const

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  // Desktop hover — activeDesktop tracks which dropdown is open
  const [activeDesktop, setActiveDesktop] = useState<string | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const close = () => { setOpen(false); setOpenDropdown(null) }

  function desktopEnter(label: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setActiveDesktop(label)
  }
  function desktopLeave() {
    closeTimer.current = setTimeout(() => setActiveDesktop(null), 120)
  }

  return (
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-3xl">

        {/* ── Desktop / main bar ─────────────────────────────────────────── */}
        <nav
          className="flex items-center justify-between px-5 py-3 rounded-2xl border border-black/[0.06]"
          style={NAV_STYLE}
        >
          <Link
            href="/"
            className="font-pixel text-xs tracking-[0.25em] text-black/70 hover:text-black transition-colors"
          >
            LUMENIZE
          </Link>

          {/* Desktop links */}
          <div
            className="hidden md:flex items-center gap-6"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            {NAV_LINKS.map((item) => {
              const isOpen = activeDesktop === item.label
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => desktopEnter(item.label)}
                  onMouseLeave={desktopLeave}
                >
                  {/* Parent label + chevron */}
                  <div className="flex items-center gap-0.5">
                    <Link
                      href={item.href}
                      className="text-[13px] text-black/60 hover:text-black transition-colors duration-200 tracking-wide"
                    >
                      {item.label}
                    </Link>
                    {item.submenu && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-black/40 transition-all duration-200 ${isOpen ? "text-black rotate-180" : ""}`}
                      />
                    )}
                  </div>

                  {/* Dropdown — pt-3 creates seamless hover bridge (no gap) */}
                  {item.submenu && (
                    <div
                      className={`absolute left-0 top-full w-52 pt-3 transition-all duration-200 ${
                        isOpen
                          ? "opacity-100 pointer-events-auto translate-y-0"
                          : "opacity-0 pointer-events-none translate-y-1"
                      }`}
                    >
                      <div className="rounded-xl bg-white border border-black/[0.08] shadow-lg py-1.5">
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.label}
                            href={subitem.href}
                            className="flex items-center justify-between px-4 py-2.5 text-[12px] text-black/60 hover:text-black hover:bg-black/[0.03] transition-colors"
                          >
                            <span>{subitem.label}</span>
                            {subitem.soon && (
                              <span className="text-[9px] tracking-widest text-black/30 bg-black/[0.05] px-1.5 py-0.5 rounded-full">SOON</span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://drive.google.com/drive/folders/1MpIBBWcUF4OwWNt6qKo1imMXK0PyXgI3?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] px-4 py-2 rounded-xl bg-black text-white hover:bg-black/85 transition-all duration-200 tracking-wide hidden md:block font-medium"
            >
              Download App
            </a>

            {/* Burger — mobile only */}
            <button
              onClick={() => setOpen(v => !v)}
              className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px] rounded-lg hover:bg-black/[0.04] transition-colors"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span
                className="block h-px bg-black/60 transition-all duration-300 origin-center"
                style={{ width: "18px", transform: open ? "translateY(6px) rotate(45deg)" : "none" }}
              />
              <span
                className="block h-px bg-black/60 transition-all duration-300"
                style={{ width: "18px", opacity: open ? 0 : 1, transform: open ? "scaleX(0)" : "none" }}
              />
              <span
                className="block h-px bg-black/60 transition-all duration-300 origin-center"
                style={{ width: "18px", transform: open ? "translateY(-6px) rotate(-45deg)" : "none" }}
              />
            </button>
          </div>
        </nav>

        {/* ── Mobile dropdown ────────────────────────────────────────────── */}
        <div
          className="md:hidden mt-2 overflow-hidden transition-all duration-300 ease-in-out"
          style={{ maxHeight: open ? "700px" : "0px", opacity: open ? 1 : 0 }}
        >
          <div
            className="rounded-2xl border border-black/[0.06] px-2 py-2 flex flex-col"
            style={NAV_STYLE}
          >
            {NAV_LINKS.map((item) => (
              <div key={item.label}>
                {/* Parent row: label (link) + chevron (toggle) */}
                <div className="flex items-center rounded-xl hover:bg-black/[0.03] transition-colors mx-1 my-0.5">
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex-1 px-3 py-3 text-[15px] text-black/65 hover:text-black transition-colors tracking-wide"
                    style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                  >
                    {item.label}
                  </Link>
                  {item.submenu && (
                    <button
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      className="px-3 py-3 text-black/40 hover:text-black transition-colors"
                      aria-label={`Toggle ${item.label} submenu`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${openDropdown === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}
                </div>

                {/* Submenu */}
                {item.submenu && openDropdown === item.label && (
                  <div className="pl-2 pr-2 pb-1">
                    <div className="bg-black/[0.025] rounded-xl px-2 py-1">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.label}
                          href={subitem.href}
                          onClick={close}
                          className="flex items-center justify-between px-4 py-2.5 text-[14px] text-black/60 hover:text-black hover:bg-black/[0.04] rounded-lg transition-colors"
                        >
                          <span>{subitem.label}</span>
                          {subitem.soon && (
                            <span className="text-[9px] tracking-widest text-black/30 bg-black/[0.05] px-1.5 py-0.5 rounded-full">SOON</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div className="mt-2 px-2 pb-1">
              <a
                href="https://drive.google.com/drive/folders/1MpIBBWcUF4OwWNt6qKo1imMXK0PyXgI3?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="block w-full text-center text-[13px] px-4 py-3 rounded-xl bg-black text-white hover:bg-black/85 transition-all duration-200 tracking-wide font-medium"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                Download App
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
