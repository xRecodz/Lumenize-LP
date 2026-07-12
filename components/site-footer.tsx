import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-black/[0.06] bg-white">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="text-sm tracking-[0.25em] font-pixel text-black/70 mb-4">LUMENIZE</div>
            <p className="text-sm text-black/50 leading-relaxed">
              Moving money globally — fast, cheap, and borderless.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium tracking-wide mb-4">Product</h4>
            <ul className="space-y-3">
              {[
                { label: "Money Transfer", href: "/#features" },
                { label: "Currency Swap", href: "/#features" },
                { label: "Wallet & Portfolio", href: "/#features" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-black/50 hover:text-black transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="https://drive.google.com/drive/folders/1MpIBBWcUF4OwWNt6qKo1imMXK0PyXgI3?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 text-sm text-black/70 font-medium hover:text-black transition-colors"
            >
              ↓ Download App
            </a>
          </div>

          <div>
            <h4 className="text-sm font-medium tracking-wide mb-4">Company</h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Our Team", href: "/team" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-black/50 hover:text-black transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium tracking-wide mb-4">Resources</h4>
            <ul className="space-y-3">
              {[
                { label: "Blog", href: "/blog" },
                { label: "FAQ", href: "/faq" },
                { label: "Documentation", href: "/docs" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-black/50 hover:text-black transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-black/[0.06] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-black/40">
          <p>&copy; {new Date().getFullYear()} Lumenize. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-black/60 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-black/60 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
