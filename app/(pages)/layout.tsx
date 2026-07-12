import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"

export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <MobileNav />
      <main>{children}</main>
      <SiteFooter />
    </div>
  )
}
