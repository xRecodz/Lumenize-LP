import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "DeFi for Everyone: How Blockchain Is Banking the Unbanked — Lumenize Blog",
  description: "1.4 billion adults have no bank account. Decentralized finance isn't just a buzzword — it might be the most powerful financial inclusion tool ever built.",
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
            <span className="text-[11px] tracking-widest text-black/35 bg-black/[0.04] px-3 py-1 rounded-full">INCLUSION</span>
            <span className="text-[11px] text-black/30">June 5, 2025</span>
            <span className="text-[11px] text-black/30">·</span>
            <span className="text-[11px] text-black/30">8 min read</span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-light leading-[1.15] tracking-tight mb-6"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            DeFi for Everyone: How Blockchain Is Banking the Unbanked
          </h1>
          <p className="text-xl text-black/50 leading-relaxed">
            1.4 billion adults have no bank account. Decentralized finance isn&apos;t just a buzzword — it might be the most powerful financial inclusion tool ever built.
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
            There&apos;s a quiet assumption baked into most financial products: that you already have a bank account. That you have a credit history. That you live in a country with a stable currency and reliable banking infrastructure.
          </p>

          <p>
            For about 1.4 billion people — roughly 17% of the global adult population — none of that is true. They&apos;re not underserved. They&apos;re simply not served at all.
          </p>

          <p>
            Decentralized finance, despite all its hype, has a genuinely compelling answer to this problem. Here&apos;s what that actually looks like in practice.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">Why People Are Unbanked in the First Place</h2>

          <p>
            The reasons are varied, but they cluster around a few recurring themes:
          </p>

          <ul className="space-y-2 pl-4">
            {[
              "Too far from a physical bank branch (common in rural sub-Saharan Africa and South/Southeast Asia)",
              "Minimum balance requirements they can't meet",
              "No formal ID documents required for account opening",
              "Distrust of institutions — often earned through historical bank failures or currency crises",
              "Fees that make low-balance accounts economically pointless",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p>
            What these people do have, overwhelmingly, is a smartphone. Mobile penetration in developing countries has outpaced banking access dramatically. In sub-Saharan Africa, around 45% of adults own a smartphone but only 33% have a bank account.
          </p>

          <p>
            That gap is exactly where blockchain finance steps in.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">What DeFi Actually Offers the Unbanked</h2>

          <p>
            DeFi — decentralized finance — is the broad category of financial services built on blockchain: lending, borrowing, saving, trading, and transferring value without a traditional bank acting as intermediary.
          </p>

          <p>
            For someone without a bank account, the value proposition is concrete:
          </p>

          <div className="space-y-3 my-6">
            {[
              { title: "A wallet in minutes, not weeks", body: "A Stellar wallet can be created from any smartphone in minutes. No branch visits. No paperwork. No minimum balance. Just a digital address that can receive, hold, and send money." },
              { title: "Send and receive money globally", body: "Remittances are a lifeline for many families in developing countries. Blockchain-based transfers arrive in seconds for pennies, vs. days and 5–10% fees via traditional services." },
              { title: "Access to dollar savings", body: "In countries with unstable local currencies, USDC gives ordinary people access to a dollar savings account. No US bank required." },
              { title: "Earning yield on savings", body: "DeFi protocols allow anyone to earn interest on their holdings — something that requires a formal bank account under the traditional system." },
            ].map(({ title, body }) => (
              <div key={title} className="rounded-xl border border-black/[0.07] bg-white p-5">
                <h3 className="text-sm font-medium text-black/80 mb-1.5">{title}</h3>
                <p className="text-sm text-black/50 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">Real World Impact, Not Theory</h2>

          <p>
            This isn&apos;t hypothetical. M-Pesa in Kenya demonstrated over a decade ago that mobile money could transform financial inclusion. Today, blockchain-based alternatives are extending that further:
          </p>

          <p>
            In Argentina, where the peso has lost enormous value in recent years, USDC adoption has surged as ordinary people use stablecoins to protect their savings from inflation. In Venezuela, crypto remittances have become a primary way for diaspora communities to send money home. In the Philippines — the world&apos;s third-largest remittance recipient — blockchain transfers are increasingly replacing expensive traditional services.
          </p>

          <p>
            These aren&apos;t early adopter stories. These are millions of real people using blockchain infrastructure for one reason: it works better than the alternative.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">The Barriers That Still Exist</h2>

          <p>
            Let&apos;s be honest about the challenges. DeFi isn&apos;t frictionless yet:
          </p>

          <ul className="space-y-2 pl-4">
            {[
              "User experience is still too complex for most non-technical users",
              "On-ramping (converting local cash to crypto) requires infrastructure that doesn't exist everywhere",
              "Regulatory uncertainty makes some services unavailable in certain jurisdictions",
              "Internet access, while growing, isn't universal",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-red-300 mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p>
            The user experience problem is the one we&apos;re directly working on. The technology works. The infrastructure is mostly there. What&apos;s missing is the layer that makes it accessible to someone who just wants to send money home — without needing to understand what a private key is.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">Where Lumenize Fits</h2>

          <p>
            Lumenize is, at its core, a financial inclusion tool. We&apos;re building the bridge between your local currency and the Stellar network — handling all the complexity underneath so that both the sender and recipient experience something that feels like sending an email.
          </p>

          <p>
            The 1.4 billion unbanked aren&apos;t waiting for traditional banks to finally notice them. They&apos;re waiting for something better. We&apos;re building it.
          </p>

        </div>

        <div className="border-t border-black/[0.06] mt-14 pt-10">
          <p className="text-sm text-black/40 mb-6">Continue reading</p>
          <Link
            href="/blog/how-we-built-lumenize"
            className="group flex items-start justify-between gap-4 rounded-2xl border border-black/[0.07] bg-white p-6 hover:border-black/[0.15] transition-all"
          >
            <div>
              <p className="text-[11px] tracking-widest text-black/35 mb-2">NEXT ARTICLE</p>
              <p className="font-medium text-black/80 group-hover:text-black transition-colors">
                How We Built Lumenize: From Frustration to Product
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-black/30 group-hover:text-black shrink-0 mt-1 transition-colors" />
          </Link>
        </div>

      </div>
    </article>
  )
}
