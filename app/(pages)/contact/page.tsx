"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Mail, MessageSquare, CheckCircle } from "lucide-react"

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle")
  const [errors, setErrors] = useState<Partial<typeof form>>({})

  function validate() {
    const e: Partial<typeof form> = {}
    if (!form.name.trim()) e.name = "Name is required"
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email"
    if (!form.subject.trim()) e.subject = "Subject is required"
    if (!form.message.trim() || form.message.length < 20) e.message = "Message must be at least 20 characters"
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setStatus("loading")
    setTimeout(() => setStatus("success"), 1600)
  }

  const fieldClass = (field: keyof typeof form) =>
    `w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all bg-black/[0.02] ${
      errors[field]
        ? "border-red-300 focus:border-red-400"
        : "border-black/[0.08] focus:border-black/20 focus:bg-white"
    }`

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

        <div className="mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] tracking-widest font-sans text-black/40 bg-black/[0.04] mb-6">
            CONTACT
          </span>
          <h1
            className="text-5xl font-light leading-[1.1] tracking-tight mb-4"
            style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
          >
            Let&apos;s talk.
          </h1>
          <p className="text-lg text-black/50 leading-relaxed">
            We usually respond within 24 hours. Or check out the{" "}
            <Link href="/faq" className="underline underline-offset-2 hover:text-black transition-colors">
              FAQ
            </Link>{" "}
            for instant answers.
          </p>
        </div>

        {/* ── Row 1: info cards — 3 equal columns ───────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

          {/* General */}
          <div className="rounded-2xl border border-black/[0.07] bg-white p-6">
            <div className="w-10 h-10 rounded-xl bg-black/[0.04] border border-black/[0.05] flex items-center justify-center mb-4">
              <Mail className="w-4 h-4 text-black/50" />
            </div>
            <p className="text-[10px] tracking-widest text-black/35 mb-2">GENERAL</p>
            <a
              href="mailto:hello@lumenize.app"
              className="text-sm text-black/80 hover:text-black transition-colors font-medium block mb-1.5"
            >
              hello@lumenize.app
            </a>
            <p className="text-xs text-black/40 leading-relaxed">Questions, partnerships &amp; press</p>
          </div>

          {/* Support */}
          <div className="rounded-2xl border border-black/[0.07] bg-white p-6">
            <div className="w-10 h-10 rounded-xl bg-black/[0.04] border border-black/[0.05] flex items-center justify-center mb-4">
              <MessageSquare className="w-4 h-4 text-black/50" />
            </div>
            <p className="text-[10px] tracking-widest text-black/35 mb-2">SUPPORT</p>
            <a
              href="mailto:support@lumenize.app"
              className="text-sm text-black/80 hover:text-black transition-colors font-medium block mb-1.5"
            >
              support@lumenize.app
            </a>
            <p className="text-xs text-black/40 leading-relaxed">Account &amp; technical help</p>
          </div>

          {/* Response Times */}
          <div className="rounded-2xl border border-black/[0.07] bg-white overflow-hidden">
            <div className="border-b border-black/[0.06] px-6 py-3.5 bg-black/[0.015]">
              <span className="text-[10px] tracking-widest text-black/35">RESPONSE TIMES</span>
            </div>
            <div className="px-6">
              {[
                { day: "Mon – Fri", time: "Within 24h",    active: true  },
                { day: "Saturday",  time: "Within 48h",    active: true  },
                { day: "Sunday",    time: "Might be slow", active: false },
              ].map(({ day, time, active }, i, arr) => (
                <div
                  key={day}
                  className={`flex items-center justify-between py-3.5 ${i < arr.length - 1 ? "border-b border-black/[0.05]" : ""}`}
                >
                  <span className="text-sm text-black/50">{day}</span>
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${active ? "bg-emerald-400" : "bg-black/15"}`} />
                    <span className={`text-sm ${active ? "text-black/70" : "text-black/35"}`}>{time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Row 2: Send a message form — full width ────────────────────── */}
        <div>
          {status === "success" ? (
            <div className="rounded-2xl border border-black/[0.07] bg-white p-12 text-center flex flex-col items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto mb-5">
                <CheckCircle className="w-7 h-7 text-emerald-500" />
              </div>
              <h3 className="text-xl font-light mb-2">Message sent!</h3>
              <p className="text-sm text-black/50 leading-relaxed max-w-sm">
                Thanks, {form.name.split(" ")[0]}. We&apos;ll get back to you at{" "}
                <span className="text-black/70">{form.email}</span> within 24 hours.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-black/[0.07] bg-white overflow-hidden">
              <div className="border-b border-black/[0.06] px-8 py-4 bg-black/[0.015]">
                <span className="text-[11px] tracking-widest text-black/40 font-mono">FEEDBACK FOR US</span>
              </div>
              <form onSubmit={handleSubmit} className="p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[11px] tracking-widest text-black/40 block">YOUR NAME</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className={fieldClass("name")}
                    />
                    {errors.name && <p className="text-[11px] text-red-400">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] tracking-widest text-black/40 block">EMAIL</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className={fieldClass("email")}
                    />
                    {errors.email && <p className="text-[11px] text-red-400">{errors.email}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] tracking-widest text-black/40 block">SUBJECT</label>
                  <input
                    type="text"
                    placeholder="What's on your mind?"
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    className={fieldClass("subject")}
                  />
                  {errors.subject && <p className="text-[11px] text-red-400">{errors.subject}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] tracking-widest text-black/40 block">MESSAGE</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us everything..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className={`${fieldClass("message")} resize-none`}
                  />
                  {errors.message && <p className="text-[11px] text-red-400">{errors.message}</p>}
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="px-8 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-black/90 disabled:opacity-60 transition-all flex items-center gap-2"
                  >
                    {status === "loading" ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : "Send Message"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
