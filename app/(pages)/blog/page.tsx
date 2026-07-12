import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog — Lumenize",
  description: "Insights, deep dives, and updates from the Lumenize team on global payments, Stellar Network, and the future of money.",
}

const POSTS = [
  {
    slug: "why-stellar-quiet-giant",
    tag: "BLOCKCHAIN",
    date: "June 20, 2025",
    readTime: "6 min read",
    title: "Why Stellar Is the Quiet Giant of Blockchain Payments",
    excerpt:
      "Everyone talks about Bitcoin and Ethereum. But when it comes to moving real money across the planet, Stellar has been quietly winning for years. Here's what the noise is missing.",
    author: "Farhan N",
  },
  {
    slug: "real-cost-sending-money-abroad",
    tag: "PAYMENTS",
    date: "June 15, 2025",
    readTime: "7 min read",
    title: "The Real Cost of Sending Money Abroad (And How to Pay Less)",
    excerpt:
      "That $15 wire fee your bank charges? That's just the tip of the iceberg. Here's what international transfers actually cost — and how blockchain changes the math entirely.",
    author: "Farhan N",
  },
  {
    slug: "stablecoins-101",
    tag: "CRYPTO 101",
    date: "June 10, 2025",
    readTime: "5 min read",
    title: "Stablecoins 101: The Boring Name for a Revolutionary Idea",
    excerpt:
      "The word \u201cstablecoin\u201d sounds about as exciting as a savings account. But the idea behind it might be the most practical innovation crypto has ever produced.",
    author: "Farhan N",
  },
  {
    slug: "defi-for-everyone",
    tag: "INCLUSION",
    date: "June 5, 2025",
    readTime: "8 min read",
    title: "DeFi for Everyone: How Blockchain Is Banking the Unbanked",
    excerpt:
      "1.4 billion adults have no bank account. Decentralized finance isn't just a buzzword — it might be the most powerful financial inclusion tool ever built.",
    author: "Farhan N",
  },
  {
    slug: "how-we-built-lumenize",
    tag: "BEHIND THE SCENES",
    date: "June 1, 2025",
    readTime: "9 min read",
    title: "How We Built Lumenize: From Frustration to Product",
    excerpt:
      "The honest story of why we built Lumenize — the frustrating experience that started it all, the technical decisions we made, and what we're still figuring out.",
    author: "Farhan N",
  },
]

const AUTHOR_GRADIENT = "from-indigo-400 to-violet-600"

function authorInitials(name: string) {
  return name.split(" ").map(n => n[0]).join("")
}

export default function BlogPage() {
  const [featured, ...rest] = POSTS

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
        <div className="mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/40 bg-black/[0.04] mb-6">
            BLOG
          </span>
          <h1
            className="text-5xl font-light leading-[1.1] tracking-tight mb-4"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Ideas Worth Reading.
          </h1>
          <p className="text-lg text-black/50 leading-relaxed">
            Deep dives on global payments, Stellar Network, and what money should look like in 2025 and beyond.
          </p>
        </div>

        {/* Featured post */}
        <Link
          href={`/blog/${featured.slug}`}
          className="group block rounded-3xl border border-black/[0.07] bg-white p-8 md:p-10 hover:border-black/[0.15] transition-all duration-300 mb-6"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="text-[11px] tracking-widest text-black/35 bg-black/[0.04] px-3 py-1 rounded-full">{featured.tag}</span>
            <span className="text-[11px] text-black/30">{featured.date}</span>
            <span className="text-[11px] text-black/30">·</span>
            <span className="text-[11px] text-black/30">{featured.readTime}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light leading-snug tracking-tight mb-4 group-hover:text-black/80 transition-colors">
            {featured.title}
          </h2>
          <p className="text-black/50 leading-relaxed mb-6 max-w-2xl">{featured.excerpt}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${AUTHOR_GRADIENT} flex items-center justify-center`}>
                <span className="text-white text-[10px] font-medium">{authorInitials(featured.author)}</span>
              </div>
              <span className="text-sm text-black/50">{featured.author}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-black/40 group-hover:text-black transition-colors">
              Read article <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </Link>

        {/* Rest of posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-black/[0.07] bg-white p-6 hover:border-black/[0.15] transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] tracking-widest text-black/35 bg-black/[0.04] px-2.5 py-1 rounded-full">{post.tag}</span>
                <span className="text-[11px] text-black/25">{post.readTime}</span>
              </div>
              <h2 className="text-lg font-light leading-snug tracking-tight mb-3 group-hover:text-black/80 transition-colors">
                {post.title}
              </h2>
              <p className="text-sm text-black/45 leading-relaxed mb-5 line-clamp-3">{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${AUTHOR_GRADIENT} flex items-center justify-center`}>
                    <span className="text-white text-[9px] font-medium">{authorInitials(post.author)}</span>
                  </div>
                  <span className="text-xs text-black/40">{post.author}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-black/25 group-hover:text-black transition-colors" />
              </div>
            </Link>
          ))}
        </div>

        {/* Subscribe */}
        <div className="mt-14 rounded-2xl border border-black/[0.07] bg-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-medium mb-1">Get new articles in your inbox.</p>
            <p className="text-sm text-black/45">No noise. Just the good stuff, whenever we publish.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 md:w-56 px-4 py-2.5 rounded-xl border border-black/[0.08] bg-black/[0.02] text-sm focus:outline-none focus:border-black/20 focus:bg-white transition-all"
            />
            <button className="px-5 py-2.5 bg-black text-white text-sm rounded-xl font-medium hover:bg-black/90 transition-all shrink-0">
              Subscribe
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
