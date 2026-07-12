import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Stablecoins 101: The Boring Name for a Revolutionary Idea — Lumenize Blog",
  description: "The word 'stablecoin' sounds about as exciting as a savings account. But the idea behind it might be the most practical innovation crypto has produced.",
}

export default function BlogPost() {
  return (
    <article className="pt-32 pb-20">
      <div className="max-w-2xl mx-auto px-6 md:px-8">

        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-black/40 hover:text-black transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[11px] tracking-widest text-black/35 bg-black/[0.04] px-3 py-1 rounded-full">CRYPTO 101</span>
            <span className="text-[11px] text-black/30">June 10, 2025</span>
            <span className="text-[11px] text-black/30">·</span>
            <span className="text-[11px] text-black/30">5 min read</span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-light leading-[1.15] tracking-tight mb-6"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Stablecoins 101: The Boring Name for a Revolutionary Idea
          </h1>
          <p className="text-xl text-black/50 leading-relaxed">
            The word &quot;stablecoin&quot; sounds about as exciting as a savings account. But the idea behind it might be the most practical innovation crypto has ever produced.
          </p>
        </div>

        <div className="border-t border-black/[0.06] mb-12" />

        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-violet-600 flex items-center justify-center">
            <span className="text-white text-sm font-medium">FN</span>
          </div>
          <div>
            <p className="text-sm font-medium">Farhan N</p>
            <p className="text-xs text-black/40">Founder &amp; Solo Developer, Lumenize</p>
          </div>
        </div>

        <div className="prose prose-sm max-w-none space-y-6 text-black/65 leading-[1.85]">

          <p className="text-lg text-black/70 leading-relaxed">
            If you&apos;ve been around crypto for more than five minutes, you&apos;ve heard the pitch: &quot;It&apos;s like digital cash, but decentralized!&quot; The problem is, most crypto isn&apos;t particularly good at being cash. Bitcoin can swing 10% in a day. Ethereum can double in a month and halve the next. That kind of volatility is fine for speculation, but it&apos;s terrible for, say, paying your rent.
          </p>

          <p>
            Stablecoins solve that problem. And in doing so, they&apos;ve quietly become the most useful thing in the crypto world — even if they have the least exciting name.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">What Is a Stablecoin?</h2>

          <p>
            Simple version: a stablecoin is a cryptocurrency designed to hold a steady value, usually pegged to a real-world currency like the US dollar.
          </p>

          <p>
            One USDC (USD Coin) is always worth $1. One USDT (Tether) is always worth $1. You can send them anywhere in the world at crypto speed and cost — but when they arrive, the recipient knows exactly what they&apos;re getting. No exchange rate surprises. No waking up to find your payment lost half its value overnight.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">The Three Types (And What Makes Them Different)</h2>

          <p>
            Not all stablecoins work the same way. There are three main models, each with different tradeoffs:
          </p>

          <div className="space-y-4 my-6">
            {[
              {
                type: "Fiat-Backed",
                examples: "USDC, USDT, EURC",
                how: "For every stablecoin in circulation, the issuer holds an equivalent amount of real dollars (or euros, etc.) in a bank account.",
                pros: "Simple to understand. Stable by design.",
                cons: "Centralized. You're trusting the issuer to actually hold those reserves.",
              },
              {
                type: "Crypto-Backed",
                examples: "DAI",
                how: "Backed by other crypto assets (usually over-collateralized to handle price swings).",
                pros: "More decentralized. No single point of trust.",
                cons: "Complex. Can lose the peg in extreme market conditions.",
              },
              {
                type: "Algorithmic",
                examples: "UST (defunct)",
                how: "Uses algorithms and incentives to maintain the peg, with no direct collateral.",
                pros: "Highly scalable if it works.",
                cons: "History has not been kind to these. Most have failed.",
              },
            ].map(({ type, examples, how, pros, cons }) => (
              <div key={type} className="rounded-xl border border-black/[0.07] bg-white p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-sm font-medium text-black/80">{type}</h3>
                  <span className="text-[11px] text-black/35 bg-black/[0.04] px-2 py-0.5 rounded-full">{examples}</span>
                </div>
                <p className="text-xs text-black/50 mb-2"><span className="text-black/35">How it works: </span>{how}</p>
                <p className="text-xs text-emerald-600 mb-1">✓ {pros}</p>
                <p className="text-xs text-red-400">✗ {cons}</p>
              </div>
            ))}
          </div>

          <p>
            For payments, fiat-backed stablecoins like USDC are the practical choice. They&apos;re boring, transparent, and they work.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">Why Stablecoins Matter for Global Payments</h2>

          <p>
            Here&apos;s the thing: moving stablecoins is basically moving dollars — but at blockchain speed and cost. That&apos;s a legitimately big deal for cross-border payments.
          </p>

          <p>
            Consider a freelancer in the Philippines getting paid by a client in Germany. Traditionally, that involves a SWIFT wire, conversion fees, correspondent bank fees, and several business days. With USDC on Stellar, the client sends dollars, the freelancer receives dollars, and the whole thing settles in under 5 seconds for a fraction of a cent.
          </p>

          <p>
            The stablecoin acts as a universal medium of exchange — a neutral ground that both parties understand. Neither side needs to understand how blockchain works. They just see dollars moving, but faster and cheaper than ever.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">What Lumenize Does With Stablecoins</h2>

          <p>
            When you use Lumenize, stablecoins handle the hard part of the transfer invisibly. You deposit local currency. We convert it to a stablecoin on the Stellar network. The stablecoin moves globally in seconds. On the recipient&apos;s end, it converts back to local currency — or stays as a stablecoin if they prefer.
          </p>

          <p>
            You never have to touch the blockchain yourself. You don&apos;t need to buy crypto, manage wallets, or worry about what XLM is trading at. You just send money, and it arrives.
          </p>

          <p>
            That&apos;s what &quot;stablecoin&quot; makes possible. Not glamorous, but genuinely transformative.
          </p>

        </div>

        <div className="border-t border-black/[0.06] mt-14 pt-10">
          <p className="text-sm text-black/40 mb-6">Continue reading</p>
          <Link
            href="/blog/defi-for-everyone"
            className="group flex items-start justify-between gap-4 rounded-2xl border border-black/[0.07] bg-white p-6 hover:border-black/[0.15] transition-all"
          >
            <div>
              <p className="text-[11px] tracking-widest text-black/35 mb-2">NEXT ARTICLE</p>
              <p className="font-medium text-black/80 group-hover:text-black transition-colors">
                DeFi for Everyone: How Blockchain Is Banking the Unbanked
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-black/30 group-hover:text-black shrink-0 mt-1 transition-colors" />
          </Link>
        </div>

      </div>
    </article>
  )
}
