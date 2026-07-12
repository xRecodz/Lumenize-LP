"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ChevronDown } from "lucide-react"

const FAQS = [
  {
    category: "The Basics",
    items: [
      {
        q: "What exactly is Lumenize?",
        a: "Lumenize is a cross-platform payment solution — a mobile app (Android) paired with a web dashboard — that lets you convert local currency into Stellar stablecoins and send them anywhere in the world in seconds, with near-zero fees. No crypto knowledge required.",
      },
      {
        q: "Is there a mobile app?",
        a: "Yes! Lumenize ships as a native Android app built with Kotlin. You can download the APK directly from our release link. The web platform (this site) is the companion dashboard for managing transfers, history, and account settings.",
      },
      {
        q: "What's the difference between the app and the website?",
        a: "The Android app is your daily driver — send money, check balances, manage your wallet on the go. The web dashboard gives you a broader view: full transaction history, account settings, and deeper portfolio controls. Both connect to the same account.",
      },
      {
        q: "Which countries can I send money to?",
        a: "We support transfers to 100+ countries via the Stellar network. We're currently focused on Southeast Asia (Indonesia, Philippines, Vietnam, Malaysia) and expanding fast.",
      },
      {
        q: "Do I need to understand crypto to use this?",
        a: "Nope. You put in regular money, the app handles everything under the hood via Stellar stablecoins, and the recipient gets regular money. It works like a fast bank transfer — you never touch crypto directly.",
      },
    ],
  },
  {
    category: "Fees & Rates",
    items: [
      {
        q: "How much does it cost?",
        a: "Stellar's network fee is just $0.00001 per transaction — basically nothing. Lumenize shows a transparent service fee clearly before you confirm. No surprises, ever.",
      },
      {
        q: "How do exchange rates work?",
        a: "We pull live market rates straight from Stellar's built-in DEX — giving you the best available rate in real time. No artificial spreads, no hidden markups.",
      },
      {
        q: "Are there hidden fees?",
        a: "Hard no. Every fee is shown before you tap confirm. What you see is exactly what you pay. We built this because we were sick of the opposite.",
      },
    ],
  },
  {
    category: "The App",
    items: [
      {
        q: "Where do I download the app?",
        a: "You can download the Lumenize Android APK from our release page (Google Drive link on this site). Just tap 'Download App' in the top navigation. iOS support is on the roadmap.",
      },
      {
        q: "What Android version do I need?",
        a: "The app supports Android 8.0 (Oreo) and above. It's been tested on a range of devices from budget to flagship.",
      },
      {
        q: "What features does the app have right now?",
        a: "The current build includes: account creation & KYC, fiat-to-stablecoin conversion, international transfer via Stellar, real-time transaction status, and wallet balance dashboard. Currency Swap and Wallet & Portfolio features are coming in the next release.",
      },
    ],
  },
  {
    category: "Security",
    items: [
      {
        q: "How secure is Lumenize?",
        a: "Very. We use end-to-end encryption, biometric authentication on mobile, and the Stellar network itself has been battle-tested by major financial institutions globally. Your keys, your custody.",
      },
      {
        q: "Are you KYC/AML compliant?",
        a: "Yes. KYC is built into the onboarding flow on both the app and web. We comply with AML requirements in every jurisdiction we support. Keeping the platform clean is non-negotiable.",
      },
    ],
  },
  {
    category: "Technical Stuff",
    items: [
      {
        q: "What is Stellar?",
        a: "Stellar is an open-source blockchain built specifically for payments. It handles 10,000+ transactions per second with sub-5-second finality and fees under a cent. It's the infrastructure powering everything under Lumenize's hood.",
      },
      {
        q: "How fast are transfers, really?",
        a: "Most transfers settle in 3–5 seconds on Stellar. Compare that to 1–5 business days via traditional bank wires. It's not even close.",
      },
      {
        q: "What tech stack is Lumenize built on?",
        a: "The mobile app is built with Kotlin (Android). The web platform runs on Next.js 16 + React + TypeScript + Tailwind CSS. The backend integrates with Stellar Horizon API and USDC on Stellar for stablecoin rails.",
      },
    ],
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-black/[0.06] last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-start justify-between py-5 text-left gap-4"
      >
        <span className="text-sm font-medium leading-relaxed">{q}</span>
        <ChevronDown
          className={`w-4 h-4 text-black/40 shrink-0 mt-0.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? "300px" : "0px", opacity: open ? 1 : 0 }}
      >
        <p className="pb-5 text-sm text-black/50 leading-relaxed">{a}</p>
      </div>
    </div>
  )
}

export default function FAQPage() {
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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/40 bg-black/[0.04] mb-6">
            FAQ
          </span>
          <h1
            className="text-5xl font-light leading-[1.1] tracking-tight mb-4"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Got questions? We got answers.
          </h1>
          <p className="text-lg text-black/50 leading-relaxed">
            Can&apos;t find what you&apos;re looking for?{" "}
            <Link href="/contact" className="underline underline-offset-2 hover:text-black transition-colors">
              Just ask us directly.
            </Link>
          </p>
        </div>

        <div className="space-y-12">
          {FAQS.map(({ category, items }) => (
            <div key={category}>
              <div className="text-[11px] tracking-widest text-black/30 mb-4">{category.toUpperCase()}</div>
              <div className="rounded-2xl border border-black/[0.07] bg-white px-8">
                {items.map(({ q, a }) => (
                  <FAQItem key={q} q={q} a={a} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-black/[0.07] bg-white p-8 text-center">
          <h3 className="text-xl font-light mb-3">Still have questions?</h3>
          <p className="text-sm text-black/50 mb-6">Our team is real humans who actually respond. Hit us up.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-black/90 transition-all"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}
