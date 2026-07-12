import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy — Lumenize",
  description: "Lumenize Privacy Policy — how we collect, use, and protect your personal data.",
}

const SECTIONS = [
  {
    title: "What We Collect",
    content: `We collect information you give us directly — like your name, email, phone number, and identity details when you sign up or transact. We also collect usage data like transaction history and account preferences to make the product better.`,
  },
  {
    title: "How We Use It",
    content: `We use your data to: provide and improve our services; verify your identity as required by KYC/AML regulations; send transaction notifications and important updates; and detect fraud and prevent illegal activity. We don't sell your data. Ever.`,
  },
  {
    title: "Who We Share It With",
    content: `We only share your information with trusted service partners who help us run the platform, payment providers required to complete your transactions, and regulatory authorities where legally required. That's it.`,
  },
  {
    title: "How We Keep It Safe",
    content: `We use industry-standard security measures — encryption in transit and at rest, access controls, and regular security audits. Your data is treated with the same care we'd want our own data treated with.`,
  },
  {
    title: "Cookies",
    content: `We use cookies and similar technologies to improve your experience, analyze usage, and personalize content. You can control cookie settings in your browser — though some features may not work as well if you disable them.`,
  },
  {
    title: "Your Rights",
    content: `You have the right to access, update, or delete your personal data. You can also request we restrict processing or object to certain uses. To exercise any of these rights, email us at privacy@lumenize.app.`,
  },
  {
    title: "How Long We Keep Data",
    content: `We keep your personal data as long as needed to provide services and meet legal obligations. After account closure, data may be retained for up to 5 years as required by financial regulations.`,
  },
  {
    title: "Policy Updates",
    content: `We may update this policy occasionally. We'll notify you of material changes via email or in-app notice. Continued use of Lumenize after notice means you accept the updated policy.`,
  },
]

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-sm text-black/40">Last updated: January 1, 2025</p>
          <p className="text-lg text-black/55 leading-relaxed mt-4">
            Your privacy matters to us. Here&apos;s the plain-English version of how we handle your data.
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
          <h3 className="font-medium mb-2">Privacy questions?</h3>
          <p className="text-sm text-black/50 mb-4">
            Reach our Data Protection team at{" "}
            <a href="mailto:privacy@lumenize.app" className="underline underline-offset-2 hover:text-black transition-colors">
              privacy@lumenize.app
            </a>
          </p>
          <Link href="/contact" className="text-sm text-black/60 hover:text-black underline underline-offset-2 transition-colors">
            Or use the contact form →
          </Link>
        </div>
      </div>
    </div>
  )
}
