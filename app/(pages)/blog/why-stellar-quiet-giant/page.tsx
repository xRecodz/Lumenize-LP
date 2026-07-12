import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Why Stellar Is the Quiet Giant of Blockchain Payments — Lumenize Blog",
  description: "Everyone talks about Bitcoin and Ethereum. But when it comes to real-world payments, Stellar has been quietly winning for years. Here's why.",
}

export default function BlogPost() {
  return (
    <article className="pt-32 pb-20">
      <div className="max-w-2xl mx-auto px-6 md:px-8">

        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[11px] tracking-widest text-black/35 bg-black/[0.04] px-3 py-1 rounded-full">BLOCKCHAIN</span>
            <span className="text-[11px] text-black/30">June 20, 2025</span>
            <span className="text-[11px] text-black/30">·</span>
            <span className="text-[11px] text-black/30">6 min read</span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-light leading-[1.15] tracking-tight mb-6"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Why Stellar Is the Quiet Giant of Blockchain Payments
          </h1>
          <p className="text-xl text-black/50 leading-relaxed">
            Everyone talks about Bitcoin and Ethereum. But when it comes to moving real money across the planet, Stellar has been quietly winning for years. Here&apos;s what the noise is missing.
          </p>
        </div>

        <div className="border-t border-black/[0.06] mb-12" />

        {/* Author */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-violet-600 flex items-center justify-center">
            <span className="text-white text-sm font-medium">FN</span>
          </div>
          <div>
            <p className="text-sm font-medium">Farhan N</p>
            <p className="text-xs text-black/40">Founder &amp; Solo Developer, Lumenize</p>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-sm max-w-none space-y-6 text-black/65 leading-[1.85]">

          <p className="text-lg text-black/70 leading-relaxed">
            If you&apos;ve been following crypto news lately, you&apos;ve probably heard endless debates about Ethereum gas fees, Bitcoin&apos;s energy use, and whatever new L2 just launched. What you probably haven&apos;t heard much about is Stellar — the blockchain that&apos;s been quietly processing real cross-border payments at scale for over a decade.
          </p>

          <p>
            That silence isn&apos;t an accident. Stellar doesn&apos;t have the hype machine. It doesn&apos;t promise to revolutionize every industry simultaneously. It does one thing, and it does it better than almost anyone: move money across borders, fast and cheap.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">Built for Payments From Day One</h2>

          <p>
            Stellar was created in 2014 by Jed McCaleb — the same person who co-founded Ripple — after he grew frustrated that Ripple was too focused on banks and not enough on individuals. The original vision was simple: build financial infrastructure that serves people who have been left out of the traditional banking system.
          </p>

          <p>
            That focus shaped every technical decision. Where Ethereum is a programmable world computer (great for smart contracts, not optimized for payments), Stellar is a payment protocol first. The result: 3–5 second settlement times, fees of $0.00001 per transaction, and a throughput of 10,000+ transactions per second.
          </p>

          <p>
            Compare that to a typical international bank transfer: 1–5 business days, fees ranging from $15 to $50, and exchange rate markups that rarely get disclosed upfront.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">The Numbers That Don&apos;t Lie</h2>

          <p>
            Let&apos;s put this in perspective. Sending $1,000 from the US to Indonesia via traditional wire transfer typically costs:
          </p>

          <div className="rounded-xl border border-black/[0.07] bg-black/[0.02] p-6 my-6">
            <div className="space-y-3 text-sm">
              {[
                ["Bank wire fee", "$25–$45"],
                ["Exchange rate markup", "2–4% (~$20–$40)"],
                ["Recipient bank fee", "$5–$15"],
                ["Total cost", "$50–$100"],
                ["Time", "2–5 business days"],
              ].map(([label, value], i) => (
                <div key={i} className={`flex justify-between ${i === 3 ? "pt-3 border-t border-black/[0.08] font-medium text-black/80" : ""}`}>
                  <span className="text-black/50">{label}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <p>
            The same transfer on Stellar: under $0.01 in network fees. Done in under 5 seconds. That&apos;s not a rounding error — that&apos;s a fundamentally different outcome for the person sending the money.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">Who&apos;s Actually Using It</h2>

          <p>
            Stellar isn&apos;t just theoretical. It&apos;s the backbone of some genuinely large payment operations:
          </p>

          <ul className="space-y-2 pl-4">
            {[
              "MoneyGram integrated Stellar for real-time USD⟷XLM conversions",
              "IBM World Wire (now Stellar-based) connects 72+ countries for cross-border settlements",
              "Circle issues USDC on Stellar, enabling low-cost dollar transfers globally",
              "Several central banks have piloted CBDCs on the Stellar network",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p>
            This isn&apos;t vaporware. These are live, production systems processing real transactions every day.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">The Built-in DEX Nobody Talks About</h2>

          <p>
            Here&apos;s the part that most people miss: Stellar has a decentralized exchange built directly into the protocol. This means you can swap between any two assets on the network — say, IDR stablecoins to USD stablecoins — without going through a third-party exchange. The swap happens atomically, in the same transaction as the transfer.
          </p>

          <p>
            This is a genuinely big deal. It means Lumenize can convert your local currency to the recipient&apos;s preferred currency in a single network operation. No extra fees. No extra time. Just one seamless transaction.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">Why It&apos;s Still Underrated</h2>

          <p>
            Stellar doesn&apos;t make for exciting headlines. It doesn&apos;t have NFT mania, DeFi yield farming, or celebrity endorsements. It has something better: it works. Reliably, cheaply, and at scale.
          </p>

          <p>
            In a space full of promises, that&apos;s rare. And it&apos;s exactly why we built Lumenize on it.
          </p>

        </div>

        <div className="border-t border-black/[0.06] mt-14 pt-10">
          <p className="text-sm text-black/40 mb-6">Continue reading</p>
          <Link
            href="/blog/real-cost-sending-money-abroad"
            className="group flex items-start justify-between gap-4 rounded-2xl border border-black/[0.07] bg-white p-6 hover:border-black/[0.15] transition-all"
          >
            <div>
              <p className="text-[11px] tracking-widest text-black/35 mb-2">NEXT ARTICLE</p>
              <p className="font-medium text-black/80 group-hover:text-black transition-colors">
                The Real Cost of Sending Money Abroad (And How to Pay Less)
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-black/30 group-hover:text-black shrink-0 mt-1 transition-colors" />
          </Link>
        </div>

      </div>
    </article>
  )
}
