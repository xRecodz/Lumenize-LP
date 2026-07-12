"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { AnimatedBackground } from "@/components/animated-background"
import { SiteFooter } from "@/components/site-footer"
import { ArrowRight, Send, Zap, Globe, Shield, TrendingUp } from "lucide-react"

// ─── Intersection Observer hook ──────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true) },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

// ─── Animated counter ────────────────────────────────────────────────────────
function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView()
  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1800
    const step = 16
    const increment = end / (duration / step)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, step)
    return () => clearInterval(timer)
  }, [inView, end])
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

// ─── Feature Card ────────────────────────────────────────────────────────────
function FeatureCard({
  icon: Icon,
  title,
  description,
  delay = 0,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  delay?: number
}) {
  const { ref, inView } = useInView(0.1)
  return (
    <div
      ref={ref}
      className="group relative rounded-2xl border border-black/[0.07] bg-white p-8 overflow-hidden transition-all duration-700 hover:border-black/[0.15] hover:bg-[#fafaf8]"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms, border-color 0.3s ease, background-color 0.3s ease`,
      }}
    >
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl border border-black/10 flex items-center justify-center mb-4 bg-black/[0.03]">
          <Icon className="w-6 h-6 text-black/70" />
        </div>
        <h3 className="text-lg font-light mb-3">{title}</h3>
        <p className="text-sm text-black/45 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

// ─── Step Card ───────────────────────────────────────────────────────────────
function StepCard({
  number,
  title,
  description,
  delay = 0,
}: {
  number: string
  title: string
  description: string
  delay?: number
}) {
  const { ref, inView } = useInView(0.1)
  return (
    <div
      ref={ref}
      className="relative rounded-2xl border border-black/[0.07] bg-white p-8 min-h-[280px] flex flex-col overflow-hidden transition-all duration-700 hover:border-black/[0.15]"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      <div className="flex-grow flex flex-col justify-between">
        <div>
          <span className="text-xs text-black/30 tracking-widest font-mono">{number}</span>
          <h3 className="text-2xl font-light mt-3 mb-4">{title}</h3>
        </div>
        <p className="text-sm text-black/45 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

// ─── Tag ──────────────────────────────────────────────────────────────────────
function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/40 bg-black/[0.04]">
      {children}
    </span>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function LumenizePage() {
  const [heroReady, setHeroReady] = useState(false)

  useEffect(() => {
    const t = requestAnimationFrame(() => setHeroReady(true))
    return () => cancelAnimationFrame(t)
  }, [])

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">

      {/* ── STICKY NAV ─────────────────────────────────────────────────────── */}
      <MobileNav />

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 md:px-12 lg:px-20 overflow-hidden">

        <div className="absolute inset-0 z-0 opacity-70">
          <AnimatedBackground />
        </div>

        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, rgba(245,244,240,0.55) 100%)",
          }}
        />

        <div className="relative z-20 max-w-4xl mx-auto text-center">
          <div className="mb-8 inline-block">
            <Tag>GLOBAL PAYMENTS, FINALLY SIMPLE</Tag>
          </div>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-light leading-[1.1] tracking-tight mb-6"
            style={{
              fontFamily: '"IBM Plex Sans", sans-serif',
              opacity: heroReady ? 1 : 0,
              filter: heroReady ? "blur(0px)" : "blur(24px)",
              transform: heroReady ? "translateY(0px)" : "translateY(32px)",
              transition:
                "opacity 1s cubic-bezier(0.16,1,0.3,1) 0ms, filter 1s cubic-bezier(0.16,1,0.3,1) 0ms, transform 1s cubic-bezier(0.16,1,0.3,1) 0ms",
            }}
          >
            Send Money Anywhere.{" "}
            <span className="text-black/40">In Seconds.</span>
          </h1>

          <p
            className="text-lg sm:text-xl text-black/50 max-w-2xl mx-auto mb-8 leading-relaxed"
            style={{
              opacity: heroReady ? 1 : 0,
              filter: heroReady ? "blur(0px)" : "blur(16px)",
              transform: heroReady ? "translateY(0px)" : "translateY(20px)",
              transition:
                "opacity 0.8s cubic-bezier(0.16,1,0.3,1) 120ms, filter 0.8s cubic-bezier(0.16,1,0.3,1) 120ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) 120ms",
            }}
          >
            Convert your cash to Stellar stablecoins and send it to anyone, anywhere on the planet — instantly.
            No banks. No delays. No BS.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            style={{
              opacity: heroReady ? 1 : 0,
              transform: heroReady ? "translateY(0px)" : "translateY(20px)",
              transition:
                "opacity 0.8s cubic-bezier(0.16,1,0.3,1) 200ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) 200ms",
            }}
          >
            <a
              href="https://drive.google.com/drive/folders/1MpIBBWcUF4OwWNt6qKo1imMXK0PyXgI3?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-black text-white rounded-xl font-medium hover:bg-black/90 transition-all duration-200 flex items-center gap-2"
            >
              Download App <ArrowRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => scrollTo("how-it-works")}
              className="px-8 py-4 border border-black/10 text-black rounded-xl font-medium hover:bg-black/[0.03] transition-all duration-200"
            >
              See How It Works
            </button>
          </div>

          {/* Stats */}
          <div className="mt-20 flex justify-center gap-8 sm:gap-16">
            {[
              { value: "100+", label: "Countries" },
              { value: "5 sec", label: "Settlement" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  opacity: heroReady ? 1 : 0,
                  filter: heroReady ? "blur(0px)" : "blur(16px)",
                  transform: heroReady ? "translateY(0px)" : "translateY(20px)",
                  transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${280 + i * 80}ms, filter 0.8s cubic-bezier(0.16,1,0.3,1) ${280 + i * 80}ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${280 + i * 80}ms`,
                }}
              >
                <div className="text-2xl sm:text-3xl font-light tracking-tight">{stat.value}</div>
                <div className="text-xs text-black/40 tracking-widest uppercase mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <div className="mb-4"><Tag>HOW IT WORKS</Tag></div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.05]">
              Three steps. That&apos;s literally it.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard
              number="01"
              title="Deposit"
              description="Drop your local currency (USD, IDR, EUR, whatever) straight into your Lumenize wallet — easy, fast, and secure."
              delay={0}
            />
            <StepCard
              number="02"
              title="Convert"
              description="We swap your cash into Stellar stablecoins at the sharpest rates. No middlemen. No markup. Just real rates."
              delay={80}
            />
            <StepCard
              number="03"
              title="Send"
              description="Fire it off to any Stellar wallet, username, or bank account on Earth. Done in under 5 seconds."
              delay={160}
            />
          </div>
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────────────────────────── */}
      <section id="features" className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <div className="mb-4"><Tag>FEATURES</Tag></div>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
              Everything you need to move money like a pro.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={Globe}
              title="Global Reach"
              description="Send to 100+ countries instantly. No borders, no limitations — just money moving at internet speed."
              delay={0}
            />
            <FeatureCard
              icon={Zap}
              title="Lightning Fast"
              description="We&apos;re talking seconds, not business days. Real-time settlement on the blockchain means no more waiting."
              delay={80}
            />
            <FeatureCard
              icon={Shield}
              title="Fort Knox Security"
              description="Bank-grade encryption, full AML/KYC compliance, and 24/7 fraud monitoring. Sleep easy."
              delay={160}
            />
            <FeatureCard
              icon={TrendingUp}
              title="Rates That Don&apos;t Suck"
              description="Live market rates with zero hidden fees. What you see is what you pay — always."
              delay={240}
            />
            <FeatureCard
              icon={Send}
              title="Send Your Way"
              description="Wallet address, username, or direct bank transfer — your call. We handle the complexity."
              delay={320}
            />
            <FeatureCard
              icon={ArrowRight}
              title="Dev-Friendly API"
              description="Clean REST API with killer docs. Integrate global payments into your app in an afternoon."
              delay={400}
            />
          </div>
        </div>
      </section>

      {/* ── WHY STELLAR ────────────────────────────────────────────────────── */}
      <section id="why-stellar" className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <Tag>STELLAR NETWORK</Tag>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.05] mt-4">
              Built on the blockchain that was born for payments.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-black/60 leading-relaxed">
                Stellar wasn&apos;t bolted on as an afterthought — it was engineered from day one to
                move money fast, cheap, and globally. The perfect rails for what we&apos;re building.
              </p>
              <ul className="space-y-3">
                {[
                  "Sub-second transaction finality",
                  "Near-zero fees ($0.00001 per tx)",
                  "Built-in DEX for instant currency swaps",
                  "Trusted by banks and financial institutions",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-black mt-2 flex-shrink-0" />
                    <span className="text-black/60">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-black/[0.07] bg-white p-8 text-center">
              <div className="text-sm text-black/40 tracking-widest uppercase mb-4">Stellar Network Stats</div>
              <div className="space-y-6">
                <div>
                  <div className="text-3xl font-light">5 seconds</div>
                  <div className="text-xs text-black/40 mt-1">Average settlement time</div>
                </div>
                <div className="border-t border-black/10" />
                <div>
                  <div className="text-3xl font-light"><Counter end={10000} suffix="+" /></div>
                  <div className="text-xs text-black/40 mt-1">Transactions per second</div>
                </div>
                <div className="border-t border-black/10" />
                <div>
                  <div className="text-3xl font-light">$0.00001</div>
                  <div className="text-xs text-black/40 mt-1">Cost per transaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DOWNLOAD ───────────────────────────────────────────────────────── */}
      <section id="download" className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-14">
            <div className="mb-4"><Tag>AVAILABLE NOW</Tag></div>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">
              The app is live. Go try it.
            </h2>
            <p className="text-lg text-black/50 max-w-xl mx-auto leading-relaxed">
              Download the Lumenize Android app and send your first transfer in under a minute.
              Fast, honest, and built on Stellar.
            </p>
          </div>

          {/* Download card */}
          <div className="rounded-3xl border border-black/[0.07] bg-white p-10 md:p-14 text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.39-1.32 2.76-2.54 3.99zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
            </div>
            <h3 className="text-2xl font-light mb-2">Lumenize for Android</h3>
            <p className="text-black/45 text-sm mb-8">Android 8.0+ · Free to download</p>
            <a
              href="https://drive.google.com/drive/folders/1MpIBBWcUF4OwWNt6qKo1imMXK0PyXgI3?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-black text-white rounded-xl font-medium hover:bg-black/90 transition-all duration-200 text-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 16l-6-6h4V4h4v6h4l-6 6zm-6 2h12v2H6v-2z"/>
              </svg>
              Download APK
            </a>
            <p className="text-xs text-black/30 mt-4">Hosted on Google Drive · Direct APK download</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Zap,    label: "Transfers in Seconds",   desc: "Stellar settles in under 5 seconds" },
              { icon: Shield, label: "Transparent Fees",       desc: "Every charge shown before you confirm" },
              { icon: Globe,  label: "100+ Countries",         desc: "Send anywhere Stellar reaches" },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-start gap-3 p-4 rounded-xl border border-black/[0.05] bg-white/60">
                <div className="w-8 h-8 rounded-lg bg-black/[0.04] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-black/60" />
                </div>
                <div>
                  <div className="text-sm font-medium text-black/80">{label}</div>
                  <div className="text-xs text-black/40 mt-0.5">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <SiteFooter />
    </div>
  )
}
