import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', eventType: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Wire to Formspree or EmailJS in a future iteration
    setSubmitted(true)
  }

  return (
    <section id="contact" aria-label="Contact" className="py-24 bg-[#F3EDE4]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-terracotta text-sm uppercase tracking-widest font-medium mb-3">
            Let's Connect
          </p>
          <h2 className="font-serif text-4xl text-brown">
            Book your event
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl text-brown mb-6">Get in touch</h3>
            <div className="space-y-5 text-brown-light">
              <div>
                <p className="text-xs uppercase tracking-widest text-terracotta font-medium mb-1">Email</p>
                <a href="mailto:hello@cateredbysaifa.com" className="hover:text-terracotta transition-colors">
                  hello@cateredbysaifa.com
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-terracotta font-medium mb-1">Phone</p>
                <a href="tel:+15550000000" className="hover:text-terracotta transition-colors">
                  (555) 000-0000
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-terracotta font-medium mb-1">Instagram</p>
                <a
                  href="https://instagram.com/cateredbysaifa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-terracotta transition-colors"
                >
                  @cateredbysaifa
                </a>
              </div>
            </div>

            <div className="mt-10 p-6 bg-cream rounded-2xl border border-brown/10">
              <p className="font-serif text-lg text-brown mb-2">Based in the DMV area</p>
              <p className="text-brown-light text-sm leading-relaxed">
                Serving DC, Maryland, and Virginia. Available for travel for special events — reach out to discuss your needs.
              </p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div>
            {submitted ? (
              <div className="bg-cream rounded-2xl p-10 text-center border border-brown/10">
                <p className="font-serif text-2xl text-brown mb-3">Thank you!</p>
                <p className="text-brown-light">We'll be in touch soon to discuss your event.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-widest text-terracotta font-medium mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full bg-cream border border-brown/20 rounded-xl px-4 py-3 text-brown placeholder-brown/30 focus:outline-none focus:border-terracotta transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-widest text-terracotta font-medium mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-cream border border-brown/20 rounded-xl px-4 py-3 text-brown placeholder-brown/30 focus:outline-none focus:border-terracotta transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="eventType" className="block text-xs uppercase tracking-widest text-terracotta font-medium mb-2">
                    Event Type
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={form.eventType}
                    onChange={handleChange}
                    required
                    className="w-full bg-cream border border-brown/20 rounded-xl px-4 py-3 text-brown focus:outline-none focus:border-terracotta transition-colors"
                  >
                    <option value="" disabled>Select event type</option>
                    <option value="wedding">Wedding</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="birthday">Birthday / Celebration</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs uppercase tracking-widest text-terracotta font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your event — date, number of guests, any dietary needs..."
                    className="w-full bg-cream border border-brown/20 rounded-xl px-4 py-3 text-brown placeholder-brown/30 focus:outline-none focus:border-terracotta transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-terracotta text-cream py-4 rounded-xl font-medium tracking-wide hover:bg-terracotta/90 transition-colors duration-200"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
