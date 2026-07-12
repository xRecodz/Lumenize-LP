import Link from "next/link"
import { ArrowLeft, Code2, BookOpen, Zap } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Documentation — Lumenize",
  description: "Developer docs, API reference, and integration guides for building with Lumenize.",
}

const SECTIONS = [
  {
    icon: Zap,
    title: "Quick Start",
    desc: "Get up and running in 5 minutes. Auth, your first request, and working code samples.",
  },
  {
    icon: Code2,
    title: "REST API Reference",
    desc: "Every endpoint, parameter, and response documented clearly. No hunting through Stack Overflow.",
  },
  {
    icon: BookOpen,
    title: "Integration Guides",
    desc: "Step-by-step walkthroughs for payments, webhooks, error handling, and edge cases.",
  },
]

export default function DocsPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6 md:px-12 lg:px-20">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-16"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] tracking-widests font-sans text-black/40 bg-black/[0.04] mb-6">
            DOCS
          </span>
          <h1
            className="text-5xl font-light leading-[1.1] tracking-tight mb-4"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Build something great.
          </h1>
          <p className="text-lg text-black/50 leading-relaxed">
            Integrate Lumenize payments into your product with our clean REST API.
            Good docs. Real examples. No fluff.
          </p>
        </div>

        <div className="rounded-3xl border border-black/[0.07] bg-white p-12 text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="text-[11px] text-amber-700 tracking-widest">COMING SOON</span>
          </div>
          <h2 className="text-2xl font-light mb-3">Docs are in the oven.</h2>
          <p className="text-black/50 leading-relaxed max-w-md mx-auto mb-8">
            We&apos;re writing docs that are actually good — code samples that work, explanations that make sense,
            and guides for real-world use cases. Worth the wait.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-black/[0.10] text-black rounded-xl text-sm font-medium hover:bg-black/[0.03] transition-all"
          >
            Contact the Dev Team
          </Link>
        </div>

        <div className="space-y-4">
          {SECTIONS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-5 rounded-2xl border border-black/[0.07] bg-white/70 px-6 py-5 opacity-60"
            >
              <div className="w-10 h-10 rounded-xl bg-black/[0.04] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-black/50" />
              </div>
              <div>
                <h3 className="text-sm font-medium mb-1">{title}</h3>
                <p className="text-sm text-black/45">{desc}</p>
              </div>
              <span className="ml-auto text-[10px] tracking-widest text-black/25 bg-black/[0.04] px-2 py-1 rounded-full shrink-0 self-start">
                SOON
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
