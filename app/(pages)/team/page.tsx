import Link from "next/link"
import { ArrowLeft, Github, Twitter, Globe } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "The Builder — Lumenize",
  description: "Lumenize is built by Farhan N — a solo developer on a mission to make global payments faster, cheaper, and actually fair.",
}

const ROLES = [
  { label: "Product Design", desc: "UI/UX, design systems, and making complex flows feel dead simple." },
  { label: "Frontend Engineering", desc: "Next.js, React, TypeScript — pixel-perfect interfaces with production-grade code." },
  { label: "Blockchain Integration", desc: "Stellar Network, stablecoin rails, wallet flows, and on-chain transaction logic." },
  { label: "Backend & Infrastructure", desc: "APIs, auth, databases, and the infrastructure that keeps everything running." },
  { label: "Product Strategy", desc: "Roadmap, user research, and deciding what actually matters to build next." },
  { label: "Compliance Research", desc: "Navigating fintech regulation, KYC requirements, and cross-border payment rules." },
]

export default function TeamPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-16"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-14 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/40 bg-black/[0.04] mb-6">
            THE BUILDER
          </span>
          <h1
            className="text-5xl font-light leading-[1.1] tracking-tight mb-4"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            One person.<br />One mission.
          </h1>
          <p className="text-lg text-black/50 leading-relaxed">
            Lumenize is a solo project — designed, engineered, and shipped by one person who got tired of watching money disappear into the banking system.
          </p>
        </div>

        {/* Main profile card */}
        <div className="rounded-3xl border border-black/[0.07] bg-white p-8 md:p-12 mb-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">

            {/* Avatar */}
            <div className="shrink-0">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-400 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-200/40">
                <span className="text-white font-medium text-3xl tracking-tight">FN</span>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div>
                  <h2 className="text-2xl font-medium tracking-tight mb-1">Farhan N</h2>
                  <p className="text-sm text-black/40 tracking-wide">Founder &amp; Solo Developer · Lumenize</p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/xrecodz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl border border-black/[0.08] flex items-center justify-center text-black/40 hover:text-black hover:border-black/20 transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="https://twitter.com/frhanzn01"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl border border-black/[0.08] flex items-center justify-center text-black/40 hover:text-black hover:border-black/20 transition-all"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href="/"
                    className="w-9 h-9 rounded-xl border border-black/[0.08] flex items-center justify-center text-black/40 hover:text-black hover:border-black/20 transition-all"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="space-y-3 text-black/55 leading-relaxed text-sm md:text-[15px]">
                <p>
                  Built Lumenize because sending money across borders was always slow, expensive, and weirdly opaque. The tech to fix it already existed — Stellar settles in seconds for pennies, stablecoins handle the currency side. Nobody had made it feel simple. So I did.
                </p>
                <p>
                  I handle everything: design, frontend, blockchain integration, backend, compliance research. Every decision is intentional. Nothing built by committee.
                </p>
                <p>
                  Lumenize is my bet that the future of global payments isn&apos;t another bank — it&apos;s a lightweight, transparent layer on open financial infrastructure.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What I do */}
        <div className="rounded-3xl border border-black/[0.07] bg-white p-8 md:p-10 mb-6">
          <h3 className="text-sm font-medium text-black/40 tracking-widest mb-6">WHAT I COVER</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ROLES.map(({ label, desc }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-black/75 mb-0.5">{label}</p>
                  <p className="text-xs text-black/40 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stack */}
        <div className="rounded-3xl border border-black/[0.07] bg-white p-8 md:p-10 mb-6">
          <h3 className="text-sm font-medium text-black/40 tracking-widest mb-6">TECH STACK</h3>
          <div className="flex flex-wrap gap-2">
            {[
              "Next.js", "React", "TypeScript", "Tailwind CSS",
              "Stellar SDK", "Stellar Horizon", "USDC / EURC", "PostgreSQL",
              "Redis", "Node.js", "Vercel", "Docker",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs text-black/55 bg-black/[0.03] border border-black/[0.06] rounded-lg"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-3xl border border-black/[0.07] bg-white p-10 text-center">
          <div className="text-[11px] tracking-widest text-black/30 mb-3">GET IN TOUCH</div>
          <h2 className="text-2xl font-light mb-3">Want to talk?</h2>
          <p className="text-black/50 leading-relaxed max-w-md mx-auto mb-7">
            Whether it&apos;s a partnership, a question about the project, or just vibing over fintech — I&apos;m one message away.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-black/90 transition-all"
          >
            Send a Message
          </Link>
        </div>

      </div>
    </div>
  )
}
