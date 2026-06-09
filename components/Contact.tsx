"use client";

import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "Hormonal Health",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="bg-sage text-white py-24 md:py-32 relative overflow-hidden">
      {/* Decorative leaf background pattern */}
      <svg
        className="absolute w-[400px] h-[400px] opacity-5 pointer-events-none z-0 -bottom-[100px] -right-[100px] -rotate-[135deg]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
        <path d="M9 22v-4h4" />
      </svg>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Context / What to expect */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="text-gold font-bold tracking-widest text-xs uppercase mb-3 block">
              Connect With Us
            </span>
            <h2 className="font-serif text-3xl md:text-[44px] text-white font-semibold mb-6 leading-tight">
              Ready to Reclaim Your Health?
            </h2>
            <p className="text-white/90 text-sm md:text-base leading-relaxed mb-8">
              Take the first step with a free 15-minute discovery call. Let's discuss your symptoms, review how our clinical programs operate, and determine if our approach is the right fit for you.
            </p>
            
            {/* Informational bullet list */}
            <div className="flex flex-col gap-4 text-sm text-white/95">
              <div className="flex items-start gap-3">
                <span className="text-gold font-bold mt-0.5">&rarr;</span>
                <div>
                  <h4 className="font-semibold text-white">No-Obligation Conversation</h4>
                  <p className="text-xs text-white/80 mt-1">A simple, exploratory talk to map out your health timeline.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gold font-bold mt-0.5">&rarr;</span>
                <div>
                  <h4 className="font-semibold text-white">Clinical Program Review</h4>
                  <p className="text-xs text-white/80 mt-1">Learn how functional labs, customized nutrition, and botanicals are integrated.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gold font-bold mt-0.5">&rarr;</span>
                <div>
                  <h4 className="font-semibold text-white">Strict Privacy Assured</h4>
                  <p className="text-xs text-white/80 mt-1">Your symptoms and history are treated with complete clinical discretion.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form Block */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-sm shadow-soft">
            {submitted ? (
              <div className="text-center py-12 flex flex-col items-center">
                <div className="w-16 h-16 bg-gold/15 rounded-full flex items-center justify-center text-gold mb-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-bold text-white mb-3">Inquiry Received</h3>
                <p className="text-white/80 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-gold font-semibold">{formData.name}</span>. Dr. Bridget and her team will review your message and contact you within 24 business hours to schedule your discovery call.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-gold focus:bg-white/10 transition-all text-sm"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-gold focus:bg-white/10 transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone field */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-gold focus:bg-white/10 transition-all text-sm"
                    />
                  </div>

                  {/* Area of Interest field */}
                  <div className="relative">
                    <label htmlFor="interest" className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-2">
                      Area of Interest
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold focus:bg-white/10 transition-all text-sm appearance-none cursor-pointer"
                    >
                      <option className="text-charcoal bg-warm-ivory" value="Hormonal Health">Hormonal Health</option>
                      <option className="text-charcoal bg-warm-ivory" value="Pregnancy & Prenatal">Pregnancy & Prenatal</option>
                      <option className="text-charcoal bg-warm-ivory" value="Metabolic Health">Metabolic Health</option>
                      <option className="text-charcoal bg-warm-ivory" value="General Naturopathic Care">General Wellness</option>
                    </select>
                    <div className="absolute right-4 bottom-3.5 pointer-events-none text-white/60">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-2">
                    How can we help you?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your symptoms or health goals..."
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-gold focus:bg-white/10 transition-all text-sm resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-gold hover:bg-gold-hover text-forest font-bold text-base rounded-full shadow-soft hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  Request Discovery Call
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
