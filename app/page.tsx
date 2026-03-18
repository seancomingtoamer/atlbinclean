"use client"

import React, { useState } from "react"
import {
  Phone, Mail, MapPin, Menu, X, ChevronRight, Droplets, Sparkles,
  CheckCircle, Send, Clock, Star, Truck, Recycle, Building2, Trash2, Instagram
} from "lucide-react"

const WEBHOOK_URL = "https://seanpro.app.n8n.cloud/webhook/atlbinclean-lead"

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
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-[#e7e5e4] z-50">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <button onClick={() => scrollTo("hero")} className="text-xl font-bold">
            ATL <span className="text-[#ff4444]">Bin Wash</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {[
              ["Home", "hero"], ["Pricing", "pricing"], ["How It Works", "how"],
              ["Gallery", "gallery"], ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="text-sm font-medium text-[#4a4a4a] hover:text-[#ff4444] transition-colors">
                {label}
              </button>
            ))}
            <a href="tel:6787374003" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ff4444] text-white rounded-lg font-medium hover:bg-[#e03b3b] transition-colors text-sm">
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
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left py-2 text-[#4a4a4a] hover:text-[#ff4444]">
                {label}
              </button>
            ))}
            <a href="tel:6787374003" className="block w-full text-center py-2.5 bg-[#ff4444] text-white rounded-lg font-medium mt-2">
              Call (678) 737-4003
            </a>
          </div>
        )}
      </nav>

      {/* ===== HERO ===== */}
      <section id="hero" className="pt-28 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Fresh, sanitized trash cans.
              <br />
              <span className="text-[#ff4444]">Right after pickup.</span>
            </h1>
            <p className="text-lg text-[#4a4a4a] mb-8 leading-relaxed">
              Veteran-owned and serving the Greater Atlanta Metro area. We offer professional trash bin cleaning
              and junk removal services. We pressure-rinse, sanitize, and deodorize your city cans curbside &mdash;
              no more stink, flies, or maggots. Need stuff hauled away? We handle that too. Serving both
              residential and commercial customers.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollTo("pricing")} className="inline-flex items-center gap-2 px-6 py-3 bg-[#ff4444] text-white rounded-lg font-medium hover:bg-[#e03b3b] transition-colors">
                See Pricing <ChevronRight className="w-5 h-5" />
              </button>
              <button onClick={() => scrollTo("contact")} className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#1a1a1a] rounded-lg font-medium hover:bg-[#f5f5f4] transition-colors">
                Contact Us
              </button>
            </div>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80"
              alt="Clean trash bins after professional ATL Bin Wash service"
              className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section id="pricing" className="py-20 px-6 bg-[#f5f5f4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
          <p className="text-center text-[#4a4a4a] max-w-2xl mx-auto mb-12">
            Choose the plan that fits your schedule. All plans include pressure-washing, sanitizing, and deodorizing your city cans.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* One-Time */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-[#ff4444]/10 flex items-center justify-center mb-4">
                <Droplets className="w-6 h-6 text-[#ff4444]" />
              </div>
              <h3 className="text-lg font-bold mb-1">One-Time Bin Cleaning</h3>
              <p className="text-sm text-[#4a4a4a] mb-4">Perfect for occasional deep cleaning or trying our service</p>
              <div className="mb-4">
                <span className="text-3xl font-bold">$59</span>
                <span className="text-[#4a4a4a]">/first can</span>
                <p className="text-sm text-[#4a4a4a]">+$10 each extra can</p>
              </div>
              <button onClick={() => scrollTo("contact")} className="w-full py-2.5 border-2 border-[#ff4444] text-[#ff4444] rounded-lg font-medium hover:bg-[#ff4444] hover:text-white transition-colors">
                Book Now
              </button>
            </div>

            {/* Membership - Most Popular */}
            <div className="bg-white rounded-xl p-6 shadow-md border-2 border-[#ff4444] relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ff4444] text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>
              <div className="w-12 h-12 rounded-lg bg-[#ff4444]/10 flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-[#ff4444]" />
              </div>
              <h3 className="text-lg font-bold mb-1">Membership</h3>
              <p className="text-sm text-[#4a4a4a] mb-1">(Pristine Bin Cleaning)</p>
              <p className="text-sm text-[#ff4444] font-medium mb-4">Seasonal Deep Clean included (1x/quarter)</p>
              <div className="mb-4">
                <span className="text-3xl font-bold">$32</span>
                <span className="text-[#4a4a4a]">/per month</span>
                <p className="text-sm text-[#4a4a4a]">+$8 each extra can</p>
              </div>
              <button onClick={() => scrollTo("contact")} className="w-full py-2.5 bg-[#ff4444] text-white rounded-lg font-medium hover:bg-[#e03b3b] transition-colors">
                Start Membership
              </button>
            </div>

            {/* Commercial */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-[#ff4444]/10 flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-[#ff4444]" />
              </div>
              <h3 className="text-lg font-bold mb-1">Commercial Bin Cleaning</h3>
              <p className="text-sm text-[#4a4a4a] mb-4">Tailored solutions for businesses and multi-unit properties</p>
              <div className="mb-4">
                <span className="text-3xl font-bold">Custom</span>
                <span className="text-[#4a4a4a]">/pricing</span>
                <p className="text-sm text-[#4a4a4a]">Volume discounts available</p>
              </div>
              <button onClick={() => scrollTo("contact")} className="w-full py-2.5 border-2 border-[#ff4444] text-[#ff4444] rounded-lg font-medium hover:bg-[#ff4444] hover:text-white transition-colors">
                Request Proposal
              </button>
            </div>

            {/* Junk Removal */}
            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-[#ff4444]/10 flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-[#ff4444]" />
              </div>
              <h3 className="text-lg font-bold mb-1">One-Time Junk Removal</h3>
              <p className="text-sm text-[#4a4a4a] mb-4">Clear out unwanted items from your home or property</p>
              <div className="mb-4">
                <span className="text-3xl font-bold">Custom</span>
                <span className="text-[#4a4a4a]">/quote</span>
                <p className="text-sm text-[#4a4a4a]">Based on job size</p>
              </div>
              <button onClick={() => scrollTo("contact")} className="w-full py-2.5 border-2 border-[#ff4444] text-[#ff4444] rounded-lg font-medium hover:bg-[#ff4444] hover:text-white transition-colors">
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
                subtitle: "Greater Atlanta \u2014 tell us your ZIP to confirm coverage.",
                desc: "We proudly serve the Greater Atlanta metropolitan area. Enter your ZIP when you contact us and we\u2019ll confirm availability."
              },
            ].map(({ icon: Icon, step, title, subtitle, desc }) => (
              <div key={step} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#ff4444]/10 flex items-center justify-center mx-auto mb-4 relative">
                  <Icon className="w-8 h-8 text-[#ff4444]" />
                  <span className="absolute -top-2 -right-2 w-7 h-7 bg-[#ff4444] text-white text-xs font-bold rounded-full flex items-center justify-center">{step}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-[#ff4444] text-sm font-medium mb-2">{subtitle}</p>
                <p className="text-[#4a4a4a] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-[#f5f5f4] rounded-xl p-6 max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-[#ff4444]" />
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
      <section id="gallery" className="py-20 px-6 bg-[#f5f5f4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">See Our Work in Action</h2>
          <p className="text-center text-[#4a4a4a] mb-12">
            Professional bin cleaning results that speak for themselves. From dirty to pristine,
            we transform your trash cans with our thorough sanitization process.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { src: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&q=80", alt: "Clean green trash bin after professional cleaning" },
              { src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80", alt: "Professional cleaning equipment in action" },
              { src: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80", alt: "Pristine clean surface after sanitization" },
              { src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80", alt: "Professional cleaning service at work" },
              { src: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&q=80", alt: "Clean bin result showing quality work" },
              { src: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&q=80", alt: "Junk removal truck loaded and ready" },
            ].map(({ src, alt }, i) => (
              <div key={i} className="relative overflow-hidden rounded-xl group cursor-pointer">
                <img
                  src={src}
                  alt={alt}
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
            <div className="bg-[#f5f5f4] rounded-xl p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Message Received!</h3>
              <p className="text-[#4a4a4a]">We&apos;ll be in touch shortly to confirm your service. For urgent needs, call (678) 737-4003.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#f5f5f4] rounded-xl p-8">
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
                        className="accent-[#ff4444]"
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
                    className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 focus:ring-[#ff4444] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Mobile * <span className="text-[#4a4a4a] text-xs">(SMS scheduling)</span></label>
                  <input
                    type="tel" required placeholder="(404) 555-1234"
                    value={formData.mobile}
                    onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 focus:ring-[#ff4444] bg-white"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input
                  type="email" required placeholder="your@email.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 focus:ring-[#ff4444] bg-white"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Street Address *</label>
                  <input
                    type="text" required placeholder="123 Main St"
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 focus:ring-[#ff4444] bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Zip Code *</label>
                  <input
                    type="text" required placeholder="30331"
                    value={formData.zip}
                    onChange={e => setFormData({ ...formData, zip: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 focus:ring-[#ff4444] bg-white"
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
                        className="accent-[#ff4444]"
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
                  className="mt-1 accent-[#ff4444]"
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
                  className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 focus:ring-[#ff4444] bg-white resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#ff4444] text-white rounded-lg font-bold text-lg hover:bg-[#e03b3b] transition-colors disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-12 px-6 bg-[#ff4444] text-white text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready for Fresh, Clean Trash Cans?</h2>
        <p className="text-lg mb-6 opacity-90">Call us directly &mdash; no forms, no hassle.</p>
        <a href="tel:6787374003" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#ff4444] rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors">
          <Phone className="w-5 h-5" /> Call (678) 737-4003
        </a>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-[#1a1a1a] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-2">ATL <span className="text-[#ff4444]">Bin Wash</span></h3>
            <p className="text-gray-400 italic mb-4">Fresh cans. Happy curb.</p>
            <p className="text-gray-400 leading-relaxed">
              Professional trash can cleaning services for the Greater Atlanta Metro area.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#ff4444]" /> (678) 737-4003</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#ff4444]" /> sean@frontdesklife.com</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#ff4444]" /> Greater Atlanta Metro</li>
              <li className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-[#ff4444]" />
                <a href="https://instagram.com/seancomingtoamerica" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff4444]">
                  @seancomingtoamerica
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2"><Trash2 className="w-4 h-4 text-[#ff4444]" /> One-Time Bin Cleaning</li>
              <li className="flex items-center gap-2"><Star className="w-4 h-4 text-[#ff4444]" /> Monthly Membership</li>
              <li className="flex items-center gap-2"><Building2 className="w-4 h-4 text-[#ff4444]" /> Commercial Cleaning</li>
              <li className="flex items-center gap-2"><Truck className="w-4 h-4 text-[#ff4444]" /> Junk Removal</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">&copy; 2026 ATL Bin Wash. Fresh cans. Happy curb.</p>
          <a href="https://frontdesklife.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 text-sm hover:text-[#ff4444] transition-colors">
            Powered by <span className="font-medium text-gray-400">FrontDeskLife</span>
          </a>
        </div>
      </footer>
    </main>
  )
}
