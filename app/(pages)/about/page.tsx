import { ArrowLeft, Globe, Shield, Zap, Smartphone, Mail } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About — Lumenize",
  description:
    "Lumenize is a cross-platform payment project — Android app + web dashboard — built on the Stellar Network to make global money transfers fast, cheap, and honest.",
}

const VALUES = [
  {
    icon: Globe,
    title: "Truly Global",
    description:
      "Every person on the planet deserves access to a fair financial system — no matter where they live or which bank they have.",
  },
  {
    icon: Shield,
    title: "Honest by Design",
    description:
      "Every fee is shown before you confirm. The exchange rate is live market rate. Nothing is hidden, ever. We built this because we were sick of the opposite.",
  },
  {
    icon: Zap,
    title: "Speed Matters",
    description:
      "Stellar settles transfers in under 5 seconds. We designed the entire product around that — because waiting days for money to move is simply unacceptable.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description:
      "The Lumenize Android app is the primary experience. The web dashboard extends it. Both connect to the same account, same wallet, same infrastructure.",
  },
]

const STACK = [
  { label: "Mobile", value: "Kotlin · Android" },
  { label: "Web", value: "Next.js · React · TypeScript" },
  { label: "Styling", value: "Tailwind CSS · shadcn/ui" },
  { label: "Blockchain", value: "Stellar Network · Horizon API" },
  { label: "Stablecoin", value: "USDC on Stellar" },
  { label: "Infra", value: "Vercel · Docker" },
]

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">

      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20 mb-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20 mb-24">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/40 bg-black/[0.04] mb-6">
          THE PROJECT
        </span>
        <h1
          className="text-5xl md:text-6xl font-light leading-[1.1] tracking-tight mb-8"
          style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
        >
          Send money globally.<br />
          <span className="text-black/40">From your phone. In seconds.</span>
        </h1>
        <p className="text-xl text-black/55 leading-relaxed max-w-2xl">
          Lumenize is a cross-platform project — an Android app paired with a web dashboard — built on the Stellar Network to make international transfers fast, transparent, and actually affordable.
        </p>
      </section>

      {/* Project profile */}
      <section className="border-t border-black/[0.06] py-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-light mb-6">The Project</h2>
              <div className="space-y-4 text-black/55 leading-relaxed">
                <p>
                  Lumenize started as a frustration with cross-border payments — slow, expensive, and deliberately opaque. The tech to fix it already existed on Stellar. What was missing was a clean, usable product on top of it.
                </p>
                <p>
                  The result is two things that work together: a native <strong className="text-black/70">Android app</strong> for everyday transfers and wallet management, and a <strong className="text-black/70">web dashboard</strong> for a fuller view of your account, history, and settings.
                </p>
                <p>
                  Both are built and maintained by a single developer — every line of code, every design decision, every product choice made intentionally.
                </p>
              </div>

              {/* Contact */}
              <div className="mt-8 flex items-center gap-3 p-4 rounded-xl border border-black/[0.07] bg-white">
                <div className="w-9 h-9 rounded-lg bg-black/[0.04] flex items-center justify-center">
                  <Mail className="w-4 h-4 text-black/50" />
                </div>
                <div>
                  <p className="text-xs text-black/40 mb-0.5">Reach the builder directly</p>
                  <a
                    href="mailto:farhannix9@gmail.com"
                    className="text-sm font-medium hover:underline underline-offset-2 transition-colors"
                  >
                    farhannix9@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="rounded-2xl border border-black/[0.07] bg-white p-8">
              <div className="space-y-6">
                {[
                  { value: "2024", label: "Project started" },
                  { value: "Android + Web", label: "Platforms" },
                  { value: "< 5 sec", label: "Transfer settlement" },
                  { value: "$0.00001", label: "Network fee per transfer" },
                  { value: "100+", label: "Countries via Stellar" },
                  { value: "Solo", label: "Built by" },
                ].map(({ value, label }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between border-b border-black/[0.05] pb-5 last:border-0 last:pb-0"
                  >
                    <span className="text-sm text-black/40">{label}</span>
                    <span className="text-xl font-light">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="border-t border-black/[0.06] py-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-3">Tech Stack</h2>
          <p className="text-black/45 mb-10 leading-relaxed">
            Purpose-built technology choices — nothing over-engineered, everything justified.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {STACK.map(({ label, value }) => (
              <div key={label} className="rounded-xl border border-black/[0.07] bg-white p-5">
                <p className="text-[11px] tracking-widest text-black/30 mb-2">{label.toUpperCase()}</p>
                <p className="text-sm font-medium text-black/70">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-black/[0.06] py-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-12 text-center">What This Project Stands For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-black/[0.07] bg-white p-8">
                <div className="w-11 h-11 rounded-xl border border-black/10 flex items-center justify-center mb-4 bg-black/[0.03]">
                  <Icon className="w-5 h-5 text-black/60" />
                </div>
                <h3 className="text-lg font-light mb-3">{title}</h3>
                <p className="text-sm text-black/45 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-black/[0.06] py-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-light mb-4">Try it now.</h2>
          <p className="text-black/50 mb-8 leading-relaxed">
            Download the Android app and send your first transfer — or reach out if you want to talk about the project.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://drive.google.com/drive/folders/1MpIBBWcUF4OwWNt6qKo1imMXK0PyXgI3?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-black text-white rounded-xl font-medium hover:bg-black/90 transition-all duration-200"
            >
              Download App
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-black/[0.1] text-black rounded-xl font-medium hover:border-black/20 transition-all duration-200"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
