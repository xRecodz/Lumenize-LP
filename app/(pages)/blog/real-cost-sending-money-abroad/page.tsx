import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "The Real Cost of Sending Money Abroad — Lumenize Blog",
  description: "That $15 wire fee your bank charges is just the beginning. Here's what international transfers actually cost — and how blockchain changes the math entirely.",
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
            <span className="text-[11px] tracking-widest text-black/35 bg-black/[0.04] px-3 py-1 rounded-full">PAYMENTS</span>
            <span className="text-[11px] text-black/30">June 15, 2025</span>
            <span className="text-[11px] text-black/30">·</span>
            <span className="text-[11px] text-black/30">7 min read</span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-light leading-[1.15] tracking-tight mb-6"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            The Real Cost of Sending Money Abroad (And How to Pay Less)
          </h1>
          <p className="text-xl text-black/50 leading-relaxed">
            That $15 wire fee your bank charges? That&apos;s just the tip of the iceberg. Here&apos;s what international transfers actually cost — and how blockchain changes the math entirely.
          </p>
        </div>

        <div className="border-t border-black/[0.06] mb-12" />

        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center">
            <span className="text-white text-sm font-medium">AW</span>
          </div>
          <div>
            <p className="text-sm font-medium">Farhan N</p>
            <p className="text-xs text-black/40">Co-Founder &amp; CEO, Lumenize</p>
          </div>
        </div>

        <div className="prose prose-sm max-w-none space-y-6 text-black/65 leading-[1.85]">

          <p className="text-lg text-black/70 leading-relaxed">
            My cousin lives in Surabaya. I live in Amsterdam. Every month, I try to send her some money — not a huge amount, just enough to help. And every single month, I watch a chunk of it disappear before it even arrives.
          </p>

          <p>
            I used to think the problem was the $25 wire fee. Then I actually started paying attention, and I realized the fee was almost the least of it.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">The Fee You See vs. The Fee You Pay</h2>

          <p>
            Banks and remittance companies are remarkably good at one thing: making their fees look smaller than they are. Here&apos;s how the actual math works on a $500 transfer from the US to Indonesia:
          </p>

          <div className="rounded-xl border border-black/[0.07] overflow-hidden my-6">
            <div className="bg-black/[0.02] border-b border-black/[0.06] px-6 py-3">
              <span className="text-[11px] tracking-widest text-black/40">TRANSFERRING $500 USD → IDR</span>
            </div>
            <div className="px-6 py-4 space-y-3 text-sm">
              {[
                { label: "Outgoing wire fee (your bank)", cost: "$25.00" },
                { label: "Exchange rate markup (~3.5%)", cost: "$17.50" },
                { label: "Correspondent bank fee", cost: "$10.00" },
                { label: "Recipient bank processing fee", cost: "$8.00" },
              ].map(({ label, cost }, i) => (
                <div key={i} className="flex justify-between">
                  <span className="text-black/50">{label}</span>
                  <span className="text-black/70 font-mono">{cost}</span>
                </div>
              ))}
              <div className="flex justify-between pt-3 border-t border-black/[0.08] font-medium text-black/80">
                <span>Total fees</span>
                <span className="font-mono text-red-500">~$60.50</span>
              </div>
              <div className="flex justify-between text-xs text-black/40">
                <span>Effective cost</span>
                <span>12.1% of transfer</span>
              </div>
            </div>
          </div>

          <p>
            One in eight dollars vanishing. And that&apos;s before we talk about the 3–5 days it takes to arrive.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">The Exchange Rate Markup Is the Real Robbery</h2>

          <p>
            Most people focus on the flat transfer fee because it&apos;s the number they actually see. But the exchange rate markup is usually larger — and it&apos;s nearly invisible.
          </p>

          <p>
            Here&apos;s how it works: the real USD/IDR exchange rate (the "mid-market rate") is the price at which currencies actually trade. Your bank takes that rate and offers you something worse — typically 2–5% below market. They pocket the difference. No disclosure required.
          </p>

          <p>
            On a $1,000 transfer, a 3% markup means $30 disappears without appearing on any fee statement. It&apos;s not hidden — it&apos;s just never shown to you clearly.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">Why the System Works This Way</h2>

          <p>
            International transfers are slow and expensive because they weren&apos;t designed to be fast and cheap. The SWIFT network — the backbone of most international transfers — was built in the 1970s. It works by sending messages between banks, each of which settles transactions in batches, often overnight.
          </p>

          <p>
            Every bank in the chain takes a cut. And because most people just accept it as "the cost of doing business," there&apos;s been little pressure to change.
          </p>

          <p>
            The World Bank estimates that global remittance fees average around 6.2%. That sounds modest until you realize that remittances represent over $700 billion annually. We&apos;re talking about $43 billion a year in fees extracted from people sending money home to family.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">What Blockchain Actually Changes</h2>

          <p>
            This is where the narrative shifts. Blockchain-based transfers don&apos;t use the SWIFT network. There are no correspondent banks. No overnight batch settlements. Just a direct transfer from sender to recipient on a shared ledger.
          </p>

          <p>
            On the Stellar network — which Lumenize is built on — the economics look like this:
          </p>

          <div className="rounded-xl border border-black/[0.07] overflow-hidden my-6">
            <div className="bg-black/[0.02] border-b border-black/[0.06] px-6 py-3">
              <span className="text-[11px] tracking-widest text-black/40">SAME $500 TRANSFER VIA LUMENIZE</span>
            </div>
            <div className="px-6 py-4 space-y-3 text-sm">
              {[
                { label: "Network transaction fee", cost: "$0.00001" },
                { label: "Exchange rate (live market rate)", cost: "Mid-market" },
                { label: "Correspondent bank fee", cost: "$0.00" },
                { label: "Recipient processing fee", cost: "$0.00" },
              ].map(({ label, cost }, i) => (
                <div key={i} className="flex justify-between">
                  <span className="text-black/50">{label}</span>
                  <span className="text-black/70 font-mono">{cost}</span>
                </div>
              ))}
              <div className="flex justify-between pt-3 border-t border-black/[0.08] font-medium text-black/80">
                <span>Total fees</span>
                <span className="font-mono text-emerald-600">&lt;$1.00</span>
              </div>
              <div className="flex justify-between text-xs text-black/40">
                <span>Settlement time</span>
                <span>Under 5 seconds</span>
              </div>
            </div>
          </div>

          <p>
            This isn&apos;t a marginal improvement. It&apos;s a structural shift in who captures the value of a transfer — the sender and recipient, not the financial intermediaries in between.
          </p>

          <h2 className="text-xl font-medium text-black/80 mt-10 mb-4">The Point Isn&apos;t to Be Cheap. It&apos;s to Be Fair.</h2>

          <p>
            We built Lumenize because we believe the money you earn should get to the people you&apos;re sending it to. Not 88% of it. Not 92% of it. All of it (minus a tiny, transparent fee that we show you upfront).
          </p>

          <p>
            The technology to do this has existed for years. The main barrier has been user experience — which is exactly the problem Lumenize was built to solve.
          </p>

          <p>
            Sending money across borders should be as unremarkable as sending an email. We&apos;re not there yet, but we&apos;re building toward it.
          </p>

        </div>

        <div className="border-t border-black/[0.06] mt-14 pt-10">
          <p className="text-sm text-black/40 mb-6">Continue reading</p>
          <Link
            href="/blog/stablecoins-101"
            className="group flex items-start justify-between gap-4 rounded-2xl border border-black/[0.07] bg-white p-6 hover:border-black/[0.15] transition-all"
          >
            <div>
              <p className="text-[11px] tracking-widest text-black/35 mb-2">NEXT ARTICLE</p>
              <p className="font-medium text-black/80 group-hover:text-black transition-colors">
                Stablecoins 101: The Boring Name for a Revolutionary Idea
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-black/30 group-hover:text-black shrink-0 mt-1 transition-colors" />
          </Link>
        </div>

      </div>
    </article>
  )
}
