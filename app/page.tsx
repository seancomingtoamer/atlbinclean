"use client"

import React, { useState } from "react"
import Image from "next/image"
import {
  Phone, Mail, MapPin, Menu, X, ChevronRight, Droplets, Sparkles,
  CheckCircle, Send, Clock, Star, Truck, Recycle, Building2, Trash2, Instagram
} from "lucide-react"

const WEBHOOK_URL = "https://seanpro.app.n8n.cloud/webhook/atlbinclean-lead"

const GREEN = "#16a34a"
const GREEN_DARK = "#15803d"
const GREEN_DARKER = "#0f4c2e"
const BLUE = "#2563eb"

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false)
  const [formData, setFormData] = useState({
    customerType: "New", name: "", mobile: "", email: "",
    address: "", zip: "", service: "One-Time", smsConsent: false, notes: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      setSubmitted(true)
    } catch {
      setSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const scrollTo = (id: string) => {
    setMobileMenu(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main className="min-h-screen bg-white text-[#1a1a1a]">
      {/* ===== NAV ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#e7e5e4]">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <button onClick={() => scrollTo("hero")} className="text-xl font-bold">
            ATL <span style={{ color: GREEN }}>Bin Wash</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {[
              ["Home", "hero"], ["Pricing", "pricing"], ["How It Works", "how"],
              ["Gallery", "gallery"], ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="text-sm font-medium text-[#4a4a4a] hover:text-[#1a1a1a] transition-colors">
                {label}
              </button>
            ))}
            <a href="tel:6787374003" className="inline-flex items-center gap-2 px-5 py-2.5 text-white rounded-lg font-medium text-sm transition-colors" style={{ backgroundColor: GREEN }}>
              <Phone className="w-4 h-4" /> Call (678) 737-4003
            </a>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden bg-white border-t border-[#e7e5e4] px-6 py-4 space-y-3">
            {[
              ["Home", "hero"], ["Pricing", "pricing"], ["How It Works", "how"],
              ["Gallery", "gallery"], ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left py-2 text-[#4a4a4a] hover:text-[#1a1a1a]">
                {label}
              </button>
            ))}
            <a href="tel:6787374003" className="block w-full text-center py-2.5 text-white rounded-lg font-medium mt-2" style={{ backgroundColor: GREEN }}>
              Call (678) 737-4003
            </a>
          </div>
        )}
      </nav>

      {/* ===== HERO ===== */}
      <section id="hero" className="relative min-h-[600px] flex items-center pt-16">
        <Image
          src="/hero-bins.png"
          alt="Professional bin cleaning service - green and blue trash cans being washed"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-white">
              Fresh, sanitized trash cans.
              <br />
              <span style={{ color: "#4ade80" }}>Right after pickup.</span>
            </h1>
            <p className="text-lg text-white/90 mb-8 leading-relaxed">
              Veteran-owned and serving the Greater Atlanta Metro area. We pressure-rinse, sanitize,
              and deodorize your city cans curbside &mdash; no more stink, flies, or maggots.
              Need stuff hauled away? We handle that too.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollTo("pricing")} className="inline-flex items-center gap-2 px-6 py-3 text-white rounded-lg font-medium transition-colors" style={{ backgroundColor: GREEN }}>
                See Pricing <ChevronRight className="w-5 h-5" />
              </button>
              <button onClick={() => scrollTo("contact")} className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white rounded-lg font-medium text-white hover:bg-white/10 transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section id="pricing" className="py-20 px-6" style={{ backgroundColor: "#f0fdf4" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
          <p className="text-center text-[#4a4a4a] max-w-2xl mx-auto mb-12">
            Choose the plan that fits your schedule. All plans include pressure-washing, sanitizing, and deodorizing your city cans.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* One-Time */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${GREEN}15` }}>
                <Droplets className="w-6 h-6" style={{ color: GREEN }} />
              </div>
              <h3 className="text-lg font-bold mb-1">One-Time Bin Cleaning</h3>
              <p className="text-sm text-[#4a4a4a] mb-4">Perfect for occasional deep cleaning or trying our service</p>
              <div className="mb-4">
                <span className="text-3xl font-bold">$59</span>
                <span className="text-[#4a4a4a]">/first can</span>
                <p className="text-sm text-[#4a4a4a]">+$10 each extra can</p>
              </div>
              <button onClick={() => scrollTo("contact")} className="w-full py-2.5 rounded-lg font-medium transition-colors text-white" style={{ backgroundColor: GREEN }}>
                Book Now
              </button>
            </div>

            {/* Membership - Most Popular */}
            <div className="bg-white rounded-xl p-6 shadow-md relative" style={{ border: `2px solid ${GREEN}` }}>
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ backgroundColor: GREEN }}>Most Popular</span>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${GREEN}15` }}>
                <Star className="w-6 h-6" style={{ color: GREEN }} />
              </div>
              <h3 className="text-lg font-bold mb-1">Membership</h3>
              <p className="text-sm text-[#4a4a4a] mb-1">(Pristine Bin Cleaning)</p>
              <p className="text-sm font-medium mb-4" style={{ color: GREEN }}>Seasonal Deep Clean included (1x/quarter)</p>
              <div className="mb-4">
                <span className="text-3xl font-bold">$32</span>
                <span className="text-[#4a4a4a]">/per month</span>
                <p className="text-sm text-[#4a4a4a]">+$8 each extra can</p>
              </div>
              <button onClick={() => scrollTo("contact")} className="w-full py-2.5 text-white rounded-lg font-medium transition-colors" style={{ backgroundColor: GREEN }}>
                Start Membership
              </button>
            </div>

            {/* Commercial */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${BLUE}15` }}>
                <Building2 className="w-6 h-6" style={{ color: BLUE }} />
              </div>
              <h3 className="text-lg font-bold mb-1">Commercial Bin Cleaning</h3>
              <p className="text-sm text-[#4a4a4a] mb-4">Tailored solutions for businesses and multi-unit properties</p>
              <div className="mb-4">
                <span className="text-3xl font-bold">Custom</span>
                <span className="text-[#4a4a4a]">/pricing</span>
                <p className="text-sm text-[#4a4a4a]">Volume discounts available</p>
              </div>
              <button onClick={() => scrollTo("contact")} className="w-full py-2.5 rounded-lg font-medium transition-colors" style={{ border: `2px solid ${GREEN}`, color: GREEN }}>
                Request Proposal
              </button>
            </div>

            {/* Junk Removal */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${BLUE}15` }}>
                <Truck className="w-6 h-6" style={{ color: BLUE }} />
              </div>
              <h3 className="text-lg font-bold mb-1">One-Time Junk Removal</h3>
              <p className="text-sm text-[#4a4a4a] mb-4">Clear out unwanted items from your home or property</p>
              <div className="mb-4">
                <span className="text-3xl font-bold">Custom</span>
                <span className="text-[#4a4a4a]">/quote</span>
                <p className="text-sm text-[#4a4a4a]">Based on job size</p>
              </div>
              <button onClick={() => scrollTo("contact")} className="w-full py-2.5 rounded-lg font-medium transition-colors" style={{ border: `2px solid ${GREEN}`, color: GREEN }}>
                Request Quote
              </button>
            </div>
          </div>
          <p className="text-center text-sm text-[#4a4a4a] mt-8">
            All prices are for standard city trash cans. Service area: Greater Atlanta Metro.
          </p>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">How It Works</h2>
          <p className="text-center text-[#4a4a4a] max-w-2xl mx-auto mb-12">
            Simple, reliable service that keeps your cans fresh and your curb happy.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: Recycle, step: "01", title: "Day After Pickup",
                subtitle: "We service the day after your trash pickup.",
                desc: "Our team knows your neighborhood schedule and arrives the day after your regular trash collection for maximum freshness."
              },
              {
                icon: Sparkles, step: "02", title: "Complete Clean",
                subtitle: "Hot rinse + sanitize + deodorize + lid & wheels.",
                desc: "We pressure-wash, sanitize with eco-safe cleaners, deodorize, and clean both the lid and wheels of your bins."
              },
              {
                icon: MapPin, step: "03", title: "Greater Atlanta Coverage",
                subtitle: "Tell us your ZIP to confirm coverage.",
                desc: "We proudly serve the Greater Atlanta metropolitan area. Enter your ZIP when you contact us and we\u2019ll confirm availability."
              },
            ].map(({ icon: Icon, step, title, subtitle, desc }) => (
              <div key={step} className="text-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 relative" style={{ backgroundColor: `${GREEN}15` }}>
                  <Icon className="w-8 h-8" style={{ color: GREEN }} />
                  <span className="absolute -top-2 -right-2 w-7 h-7 text-white text-xs font-bold rounded-full flex items-center justify-center" style={{ backgroundColor: GREEN }}>{step}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-sm font-medium mb-2" style={{ color: GREEN }}>{subtitle}</p>
                <p className="text-[#4a4a4a] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl p-6 max-w-2xl mx-auto text-center" style={{ backgroundColor: "#f0fdf4" }}>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-5 h-5" style={{ color: GREEN }} />
              <h4 className="font-bold">Service Window</h4>
            </div>
            <p className="text-[#4a4a4a]">
              We typically service between 8 AM - 4 PM the day after your regular trash pickup.
              No need to be home &mdash; we work curbside!
            </p>
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section id="gallery" className="py-20 px-6" style={{ backgroundColor: "#f0fdf4" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">See Our Work in Action</h2>
          <p className="text-center text-[#4a4a4a] mb-12">
            Professional bin cleaning results that speak for themselves. From dirty to pristine,
            we transform your trash cans with our thorough sanitization process.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { src: "/macro-clean.png", alt: "Close-up of clean green trash bin with water droplets" },
              { src: "/bins-washing.png", alt: "Green and blue bins being professionally cleaned with soap" },
              { src: "/bins-suds.png", alt: "Trash bins covered in soap suds during cleaning" },
              { src: "/hero-bins.png", alt: "Professional bin washing with equipment and clean bins" },
              { src: "/macro-droplets.png", alt: "Pristine green bin surface with water beads after cleaning" },
              { src: "/apartment-bins.png", alt: "Modern Atlanta apartment community with clean green bins" },
            ].map(({ src, alt }, i) => (
              <div key={i} className="relative overflow-hidden rounded-xl group">
                <Image
                  src={src}
                  alt={alt}
                  width={400}
                  height={300}
                  className="w-full h-48 md:h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT FORM ===== */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-center text-[#4a4a4a] max-w-xl mx-auto mb-12">
            Ready to keep your trash cans fresh and clean? Send us a message below.
          </p>

          {submitted ? (
            <div className="rounded-xl p-12 text-center" style={{ backgroundColor: "#f0fdf4" }}>
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Message Received!</h3>
              <p className="text-[#4a4a4a]">We&apos;ll be in touch shortly to confirm your service. For urgent needs, call (678) 737-4003.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-xl p-8" style={{ backgroundColor: "#f0fdf4" }}>
              <h3 className="text-xl font-bold mb-6">Send Us a Message</h3>
              <p className="text-sm text-[#4a4a4a] mb-6">Fill out the form below and we&apos;ll get back to you soon</p>

              {/* New or Returning */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">New or Returning? *</label>
                <div className="flex gap-4">
                  {["New", "Returning"].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio" name="customerType" value={type}
                        checked={formData.customerType === type}
                        onChange={e => setFormData({ ...formData, customerType: e.target.value })}
                        style={{ accentColor: GREEN }}
                      />
                      <span className="text-sm">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name *</label>
                  <input
                    type="text" required placeholder="Your name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Mobile * <span className="text-[#4a4a4a] text-xs">(SMS scheduling)</span></label>
                  <input
                    type="tel" required placeholder="(404) 555-1234"
                    value={formData.mobile}
                    onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input
                  type="email" required placeholder="your@email.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Street Address *</label>
                  <input
                    type="text" required placeholder="123 Main St"
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Zip Code *</label>
                  <input
                    type="text" required placeholder="30331"
                    value={formData.zip}
                    onChange={e => setFormData({ ...formData, zip: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                  />
                </div>
              </div>

              {/* Service Type */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Service *</label>
                <div className="flex flex-wrap gap-4">
                  {["One-Time", "Membership", "Commercial"].map(svc => (
                    <label key={svc} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio" name="service" value={svc}
                        checked={formData.service === svc}
                        onChange={e => setFormData({ ...formData, service: e.target.value })}
                        style={{ accentColor: GREEN }}
                      />
                      <span className="text-sm">{svc}</span>
                    </label>
                  ))}
                </div>
              </div>

              <label className="flex items-start gap-2 mb-4 cursor-pointer">
                <input
                  type="checkbox" required
                  checked={formData.smsConsent}
                  onChange={e => setFormData({ ...formData, smsConsent: e.target.checked })}
                  className="mt-1"
                  style={{ accentColor: GREEN }}
                />
                <span className="text-sm text-[#4a4a4a]">
                  I agree to receive texts about scheduling. Reply STOP to opt-out. *
                </span>
              </label>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-1">Anything we should know? (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about any special requirements..."
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white resize-none" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 text-white rounded-lg font-bold text-lg transition-colors disabled:opacity-50"
                style={{ backgroundColor: GREEN }}
              >
                <Send className="w-5 h-5" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-12 px-6 text-white text-center" style={{ backgroundColor: GREEN_DARK }}>
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready for Fresh, Clean Trash Cans?</h2>
        <p className="text-lg mb-6 text-white/80">Call us directly &mdash; no forms, no hassle.</p>
        <a href="tel:6787374003" className="inline-flex items-center gap-2 px-8 py-4 bg-white rounded-lg font-bold text-lg transition-colors" style={{ color: GREEN_DARK }}>
          <Phone className="w-5 h-5" /> Call (678) 737-4003
        </a>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="py-16 px-6 text-white" style={{ backgroundColor: GREEN_DARKER }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-2">ATL <span style={{ color: "#4ade80" }}>Bin Wash</span></h3>
            <p className="text-white/50 italic mb-4">Fresh cans. Happy curb.</p>
            <p className="text-white/50 leading-relaxed">
              Professional trash can cleaning services for the Greater Atlanta Metro area.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-white/50">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4" style={{ color: "#4ade80" }} /> (678) 737-4003</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" style={{ color: "#4ade80" }} /> sean@frontdesklife.com</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" style={{ color: "#4ade80" }} /> Greater Atlanta Metro</li>
              <li className="flex items-center gap-2">
                <Instagram className="w-4 h-4" style={{ color: "#4ade80" }} />
                <a href="https://instagram.com/seancomingtoamerica" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  @seancomingtoamerica
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-white/50">
              <li className="flex items-center gap-2"><Trash2 className="w-4 h-4" style={{ color: "#4ade80" }} /> One-Time Bin Cleaning</li>
              <li className="flex items-center gap-2"><Star className="w-4 h-4" style={{ color: "#4ade80" }} /> Monthly Membership</li>
              <li className="flex items-center gap-2"><Building2 className="w-4 h-4" style={{ color: "#4ade80" }} /> Commercial Cleaning</li>
              <li className="flex items-center gap-2"><Truck className="w-4 h-4" style={{ color: "#4ade80" }} /> Junk Removal</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">&copy; 2026 ATL Bin Wash. Fresh cans. Happy curb.</p>
          <a href="https://frontdesklife.com" target="_blank" rel="noopener noreferrer" className="text-white/30 text-sm hover:text-white/60 transition-colors">
            Powered by <span className="font-medium text-white/50">FrontDeskLife</span>
          </a>
        </div>
      </footer>
    </main>
  )
}
