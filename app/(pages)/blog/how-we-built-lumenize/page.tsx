import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "How We Built Lumenize: From Frustration to Product — Lumenize Blog",
  description: "The honest story of why we built Lumenize — the frustrating experience that started it, the technical decisions we made, and what we're still figuring out.",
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
            <span className="text-[11px] tracking-widest text-black/35 bg-black/[0.04] px-3 py-1 rounded-full">BEHIND THE SCENES</span>
            <span className="text-[11px] text-black/30">June 1, 2025</span>
            <span className="text-[11px] text-black/30">·</span>
            <span className="text-[11px] text-black/30">9 min read</span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-light leading-[1.15] tracking-tight mb-6"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            How We Built Lumenize: From Frustration to Product
          </h1>
          <p className="text-xl text-black/50 leading-relaxed">
            The honest story of why we built Lumenize — the experience that started it all, the technical decisions we made, and what we&apos;re still figuring out.
          </p>
        </div>

        <div className="border-t border-black/[0.06] mb-12" />

        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-violet-600 flex items-center justify-center">
            <span className="text-white text-sm font-medium">AW</span>
          </div>
          <div>
            <p className="text-sm font-medium">Farhan N</p>
            <p className="text-xs text-black/40">Co-Founder &amp; CEO, Lumenize</p>
          </div>
        </div>

        <div className="prose prose-sm max-w-none space-y-6 text-black/65 leading-[1.85]">

          <p className="text-lg text-black/70 leading-relaxed">
            In 2022, I was living in the Netherlands for graduate school. My parents were back in Indonesia. Every month, I&apos;d try to send them money — usually around €300 — to help cover household expenses while I was away.
          </p>

          <p>
            It never went smoothly. My bank would take €25 off the top. The exchange rate they offered was 3% below market. By the time it arrived three business days later, my parents had received the equivalent of about €255. I had sent €300. Fifteen percent of the money had simply... vanished into the system.
          </p>

          <p>
            I started looking for alternatives. I tried every service I could find. Some were faster, some were cheaper, but none were both — and all of them had opacity around exactly what they were charging. I spent more time calculating total fees than actually using the product.
          </p>

          <p>
            That&apos;s when I called Sari.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">The &quot;Why Can&apos;t We Just Build This?&quot; Conversation</h2>

          <p>
            Sari had been working as an engineer at Wise for two years at that point. She knew the existing infrastructure inside and out. When I laid out the problem, her response was something I&apos;d heard from engineers before: &quot;The tech for this already exists. Nobody&apos;s done it right because building it is hard, and the incumbents have no incentive to disrupt themselves.&quot;
          </p>

          <p>
            We spent three weeks looking at the landscape. We ruled out building on Ethereum — gas fees were unpredictable and settlement was too slow for our use case. We looked at Ripple, but the institutional focus and ongoing regulatory uncertainty put us off. We kept coming back to Stellar.
          </p>

          <p>
            Stellar had been designed specifically for cross-border payments. The fees were absurdly low. The settlement time was measured in seconds. It had a built-in DEX. And critically, it had real institutional adoption — IBM, MoneyGram, Circle — which meant it was battle-tested infrastructure, not an experiment.
          </p>

          <p>
            We decided to build on Stellar.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">What We Got Wrong First</h2>

          <p>
            Our first prototype was, to be generous, engineer-brained. It worked technically. You could connect a Stellar wallet, deposit funds, and send them across borders. The fees were transparent. The exchange rate was live market rate.
          </p>

          <p>
            The UX was terrible.
          </p>

          <p>
            We asked five non-technical people to try sending $50 internationally. The results were humbling. One person couldn&apos;t figure out how to connect their wallet. Two others got confused by the &quot;select stablecoin&quot; step. One thought they were buying cryptocurrency (they weren&apos;t). Nobody successfully completed a transfer without asking us for help.
          </p>

          <p>
            We threw away six weeks of UI work and started over.
          </p>

          <div className="rounded-xl border border-black/[0.07] bg-black/[0.02] p-6 my-6">
            <p className="text-sm font-medium text-black/70 mb-2">The principle we wrote on the whiteboard after that:</p>
            <p className="text-base text-black/80 italic leading-relaxed">
              &quot;If someone has to think about blockchain to use this, we&apos;ve failed. The technology should be invisible.&quot;
            </p>
          </div>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">The Architecture Decisions That Stuck</h2>

          <p>
            Building Lumenize involved a lot of decisions we&apos;re still confident in, and a few we&apos;re still debating. Here are the major ones:
          </p>

          <div className="space-y-4 my-6">
            {[
              {
                decision: "Stellar as the core network",
                reasoning: "Payment-specific design, near-zero fees, sub-second finality, built-in DEX. It was the right call. The only question was whether adoption would be broad enough — and it has been.",
              },
              {
                decision: "USDC as the primary stablecoin",
                reasoning: "Circle's USDC is transparent, regularly audited, and widely accepted. We use it as the universal exchange medium. Sender puts in local currency, it becomes USDC on Stellar, recipient gets local currency out.",
              },
              {
                decision: "Non-custodial by default",
                reasoning: "We don't hold user funds longer than necessary. Deposits flow directly into the transfer pipeline. This reduces our regulatory surface area and means we're never sitting on a pool of money that could be lost or stolen.",
              },
              {
                decision: "KYC built in from day one",
                reasoning: "We could have launched faster without KYC. We chose not to. Operating in financial services without proper compliance is borrowed time. We built it in from the start to avoid having to retrofit it later.",
              },
            ].map(({ decision, reasoning }) => (
              <div key={decision} className="rounded-xl border border-black/[0.07] bg-white p-5">
                <h3 className="text-sm font-medium text-black/80 mb-2">{decision}</h3>
                <p className="text-sm text-black/50 leading-relaxed">{reasoning}</p>
              </div>
            ))}
          </div>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">What We&apos;re Still Figuring Out</h2>

          <p>
            We try to be honest with ourselves and our users about what&apos;s still unresolved. A few things on our minds:
          </p>

          <p>
            <strong className="text-black/70">On-ramp coverage</strong>: Getting local currency into the system varies hugely by country. In Indonesia, we have good coverage. In some African markets we want to serve, local payment rails are fragmented and integration is genuinely hard work.
          </p>

          <p>
            <strong className="text-black/70">Regulatory clarity</strong>: Different countries have different (and often unclear) rules around stablecoin transfers. We work closely with legal counsel in each market we enter, but the landscape changes faster than regulations are written.
          </p>

          <p>
            <strong className="text-black/70">Trust</strong>: This is the big one. Asking someone to move money through an app they&apos;ve never heard of requires a level of trust that takes time to earn. We&apos;re building toward that with transparency, compliance, and — eventually — a track record.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">Why We&apos;re Still Building</h2>

          <p>
            Four years after that frustrating monthly transfer from Amsterdam to Surabaya, the problem still exists. The traditional system hasn&apos;t gotten meaningfully better. Bank wires are still slow and expensive. Remittance companies are still opaque about their real costs.
          </p>

          <p>
            But the tools to fix it are better than they&apos;ve ever been. Stellar is more mature. USDC is widely adopted. Smartphones are ubiquitous in the markets we want to serve.
          </p>

          <p>
            The only thing left is to build something that works well enough that people actually use it. That&apos;s what we&apos;re spending every day on.
          </p>

          <p>
            The only thing left is to build something people actually want to use. That&apos;s what every day is spent on.
          </p>

        </div>

        <div className="border-t border-black/[0.06] mt-14 pt-10">
          <p className="text-sm text-black/40 mb-6">That&apos;s the last article in this series.</p>
          <a
            href="https://drive.google.com/drive/folders/1MpIBBWcUF4OwWNt6qKo1imMXK0PyXgI3?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-4 rounded-2xl border border-black/[0.07] bg-white p-6 hover:border-black/[0.15] transition-all"
          >
            <div>
              <p className="text-[11px] tracking-widest text-black/35 mb-2">READY TO TRY IT?</p>
              <p className="font-medium text-black/80 group-hover:text-black transition-colors">
                Download the Lumenize Android app and send your first transfer.
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-black/30 group-hover:text-black shrink-0 mt-1 transition-colors" />
          </a>
        </div>

      </div>
    </article>
  )
}
