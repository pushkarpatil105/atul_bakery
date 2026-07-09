"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  CheckCircle,
} from "lucide-react";
import { siteConfig } from "@/site.config";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo: just show success state
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
    setFormState({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-primary py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-secondary blur-3xl" />
        </div>
        <div className="container-bakery relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl sm:text-5xl font-bold text-white mb-3"
          >
            Get in Touch 💌
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 font-body text-lg max-w-xl"
          >
            Have a question, custom order request, or just want to say hi?
            We&apos;d love to hear from you!
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container-bakery">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm">
                <h2 className="font-heading text-2xl font-bold text-primary mb-2">
                  Send us a Message
                </h2>
                <p className="text-sm text-primary-light/50 font-body mb-8">
                  Fill out the form and we&apos;ll get back to you within 24 hours
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-16 h-16 rounded-full bg-soft flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={32} className="text-primary" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                      Message Sent! 🎉
                    </h3>
                    <p className="text-primary-light/60 font-body">
                      We&apos;ll get back to you soon. Thank you!
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-1">
                      <label className="block text-sm font-medium font-body text-primary mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-primary/8 text-sm font-body text-primary placeholder:text-primary-light/30 focus:outline-none focus:border-accent/50 transition-colors"
                        id="contact-name"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="block text-sm font-medium font-body text-primary mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-primary/8 text-sm font-body text-primary placeholder:text-primary-light/30 focus:outline-none focus:border-accent/50 transition-colors"
                        id="contact-email"
                      />
                    </div>

                    <div className="sm:col-span-1">
                      <label className="block text-sm font-medium font-body text-primary mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-primary/8 text-sm font-body text-primary placeholder:text-primary-light/30 focus:outline-none focus:border-accent/50 transition-colors"
                        id="contact-phone"
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="block text-sm font-medium font-body text-primary mb-2">
                        Subject
                      </label>
                      <select
                        name="subject"
                        value={formState.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-primary/8 text-sm font-body text-primary focus:outline-none focus:border-accent/50 transition-colors cursor-pointer"
                        id="contact-subject"
                      >
                        <option value="">Select a topic</option>
                        <option value="custom-cake">Custom Cake Order</option>
                        <option value="wedding">Wedding Cake Enquiry</option>
                        <option value="bulk">Bulk / Corporate Order</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium font-body text-primary mb-2">
                        Your Message *
                      </label>
                      <textarea
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us about your celebration, preferred flavour, date, and any special requests..."
                        className="w-full px-4 py-3 rounded-xl bg-background border border-primary/8 text-sm font-body text-primary placeholder:text-primary-light/30 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                        id="contact-message"
                      />
                    </div>

                    <div className="sm:col-span-2 pt-2">
                      <button
                        type="submit"
                        className="btn btn-primary w-full sm:w-auto text-base py-3.5 px-10 cursor-pointer"
                        id="contact-submit"
                      >
                        <Send size={18} />
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Quick Contact Cards */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-primary mb-5">
                  Quick Contact
                </h3>
                <div className="space-y-5">
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <Phone size={18} className="text-accent" />
                    </div>
                    <div>
                      <span className="text-xs text-primary-light/50 font-body">
                        Call Us
                      </span>
                      <p className="font-body text-sm text-primary font-medium group-hover:text-accent transition-colors">
                        {siteConfig.contact.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors">
                      <Mail size={18} className="text-secondary" />
                    </div>
                    <div>
                      <span className="text-xs text-primary-light/50 font-body">
                        Email Us
                      </span>
                      <p className="font-body text-sm text-primary font-medium group-hover:text-secondary transition-colors">
                        {siteConfig.contact.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-soft/50 flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-primary" />
                    </div>
                    <div>
                      <span className="text-xs text-primary-light/50 font-body">
                        Visit Us
                      </span>
                      <p className="font-body text-sm text-primary font-medium">
                        {siteConfig.contact.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Clock size={18} className="text-accent" />
                    </div>
                    <div>
                      <span className="text-xs text-primary-light/50 font-body">
                        Opening Hours
                      </span>
                      <p className="font-body text-sm text-primary font-medium">
                        {siteConfig.contact.hours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={siteConfig.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-[#25D366] rounded-2xl p-6 text-white group hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-bold">
                      Chat on WhatsApp
                    </h4>
                    <p className="text-white/80 text-sm font-body">
                      Quick replies • Share photos • Easy ordering
                    </p>
                  </div>
                </div>
              </a>

              {/* Social Links */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-primary mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium font-body hover:shadow-lg transition-shadow"
                  >
                    <InstagramIcon size={18} />
                    Instagram
                  </a>
                  <a
                    href={siteConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1877F2] text-white text-sm font-medium font-body hover:shadow-lg transition-shadow"
                  >
                    <FacebookIcon size={18} />
                    Facebook
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                <div className="aspect-[4/3] bg-soft/30 flex items-center justify-center">
                  <div className="text-center p-6">
                    <MapPin
                      size={40}
                      className="text-accent mx-auto mb-3"
                    />
                    <p className="font-heading text-lg font-bold text-primary mb-1">
                      Find Us Here
                    </p>
                    <p className="text-xs text-primary-light/50 font-body mb-4">
                      {siteConfig.contact.address}
                    </p>
                    <a
                      href={siteConfig.contact.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary text-sm"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
