import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service — Lumenize",
  description: "Lumenize Terms of Service — the rules of the road for using our platform.",
}

const SECTIONS = [
  {
    title: "Accepting These Terms",
    content: `By using Lumenize, you agree to these terms in full. If you don't agree, please don't use our services. We may update these terms from time to time — we'll always give you reasonable notice when we do.`,
  },
  {
    title: "Who Can Use Lumenize",
    content: `You must be at least 18 years old to use our services. By using Lumenize, you confirm you're legally capable of entering contracts, not on any international sanctions list, and compliant with all applicable laws in your jurisdiction.`,
  },
  {
    title: "Your Account",
    content: `You're responsible for keeping your login credentials secure. Tell us immediately if you suspect unauthorized access to your account. We're not liable for losses resulting from account compromise caused by your failure to keep credentials safe.`,
  },
  {
    title: "Payment Services",
    content: `Lumenize facilitates fiat-to-Stellar conversions and fund transfers. All transactions are final once confirmed on the blockchain. You're responsible for verifying all transaction details — including wallet addresses and amounts — before confirming.`,
  },
  {
    title: "Fees & Taxes",
    content: `All fees are displayed clearly before you confirm any transaction. You're responsible for paying applicable taxes on your transactions per the laws of your jurisdiction. We don't provide tax advice.`,
  },
  {
    title: "What You Can't Do",
    content: `Don't use Lumenize for: illegal activity or fraud; money laundering or terrorism financing; intellectual property violations; sending harmful or disruptive content; or any purpose that breaks applicable law. Violations result in immediate account termination.`,
  },
  {
    title: "Our Liability",
    content: `Lumenize isn't liable for indirect, incidental, or consequential damages arising from using our services. Our maximum liability is limited to the amount you've transacted through our platform in the 90 days before any claim.`,
  },
  {
    title: "Termination",
    content: `We may suspend or terminate your access if you violate these terms or if we're legally required to. You can close your account anytime by contacting our support team.`,
  },
  {
    title: "Governing Law",
    content: `These terms are governed by the laws of the Republic of Indonesia. Any disputes will be resolved through arbitration in Jakarta per the rules of the Indonesian National Arbitration Board (BANI).`,
  },
]

export default function TermsPage() {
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
            LEGAL
          </span>
          <h1
            className="text-4xl font-light leading-[1.1] tracking-tight mb-4"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Terms of Service
          </h1>
          <p className="text-sm text-black/40">Last updated: January 1, 2025</p>
          <p className="text-lg text-black/55 leading-relaxed mt-4">
            The rules of the road. Read these before you use Lumenize.
          </p>
        </div>

        <div className="space-y-6">
          {SECTIONS.map(({ title, content }, i) => (
            <div key={title} className="rounded-2xl border border-black/[0.07] bg-white p-8">
              <div className="flex items-start gap-4">
                <span className="text-[11px] font-mono text-black/25 shrink-0 mt-1">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="font-medium mb-3">{title}</h2>
                  <p className="text-sm text-black/55 leading-relaxed">{content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-black/[0.07] bg-white p-7">
          <h3 className="font-medium mb-2">Questions about these terms?</h3>
          <p className="text-sm text-black/50 mb-4">
            Reach our legal team at{" "}
            <a href="mailto:legal@lumenize.app" className="underline underline-offset-2 hover:text-black transition-colors">
              legal@lumenize.app
            </a>
          </p>
          <div className="flex gap-4 text-sm">
            <Link href="/privacy" className="text-black/60 hover:text-black underline underline-offset-2 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="text-black/60 hover:text-black underline underline-offset-2 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
