import React from "react";

export default function Footer() {
  return (
    <footer className="bg-forest text-warm-ivory pt-20 pb-8 text-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 w-full">
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr] gap-10 lg:gap-12 mb-16">
          {/* Column 1: Logo & Tagline */}
          <div className="flex flex-col">
            <div className="font-serif text-2xl font-bold text-white flex items-center gap-2 mb-4">
              <svg
                className="text-sage w-6.5 h-6.5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
                <path d="M9 22v-4h4" />
              </svg>
              <span>Dr. Bridget, ND</span>
            </div>
            <p className="opacity-80 leading-relaxed mb-6">
              Science-backed naturopathic medicine that listens to your whole body. Restoring balance naturally.
            </p>
            {/* Social Icons (Outline style) */}
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full border border-warm-ivory/20 flex items-center justify-center text-warm-ivory hover:bg-warm-ivory hover:text-forest hover:border-warm-ivory hover:-translate-y-0.5 transition-all duration-300" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-warm-ivory/20 flex items-center justify-center text-warm-ivory hover:bg-warm-ivory hover:text-forest hover:border-warm-ivory hover:-translate-y-0.5 transition-all duration-300" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-warm-ivory/20 flex items-center justify-center text-warm-ivory hover:bg-warm-ivory hover:text-forest hover:border-warm-ivory hover:-translate-y-0.5 transition-all duration-300" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-warm-ivory/20 flex items-center justify-center text-warm-ivory hover:bg-warm-ivory hover:text-forest hover:border-warm-ivory hover:-translate-y-0.5 transition-all duration-300" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col">
            <h4 className="text-white font-serif text-lg font-semibold mb-6 pb-2 border-b border-rose/30 w-max">Quick Links</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              <li><a href="#" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Home</a></li>
              <li><a href="#about" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">About</a></li>
              <li><a href="#services" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Services</a></li>
              <li><a href="#specialties" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Conditions Treated</a></li>
              <li><a href="#how-it-works" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Patient Resources</a></li>
              {/* <li><a href="#blog" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Blog</a></li> */}
              <li><a href="#contact" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Book Appointment</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="flex flex-col">
            <h4 className="text-white font-serif text-lg font-semibold mb-6 pb-2 border-b border-rose/30 w-max">Services</h4>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              <li><a href="#services" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Hormonal Health</a></li>
              <li><a href="#services" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Pregnancy & Prenatal</a></li>
              <li><a href="#services" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Metabolic Health</a></li>
              <li><a href="#services" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Functional Testing</a></li>
              <li><a href="#contact" className="opacity-80 hover:opacity-100 hover:text-gold hover:translate-x-1 inline-block transition-all duration-200">Discovery Call</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="flex flex-col">
            <h4 className="text-white font-serif text-lg font-semibold mb-6 pb-2 border-b border-rose/30 w-max">Contact Info</h4>
            <div className="flex flex-col gap-4 opacity-80">
              <div className="flex items-start gap-2.5 leading-relaxed">
                <svg className="text-rose w-4 h-4 mt-1.5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>120 Wellness Way, Suite A<br />San Francisco, CA 94102</span>
              </div>
              <div className="flex items-start gap-2.5 leading-relaxed">
                <svg className="text-rose w-4 h-4 mt-1.5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>(415) 555-0190</span>
              </div>
              <div className="flex items-start gap-2.5 leading-relaxed">
                <svg className="text-rose w-4 h-4 mt-1.5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>hello@drbridgetnd.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-warm-ivory/10 pt-8 flex flex-col items-center gap-4 text-center">
          <p className="text-xs opacity-60 leading-relaxed max-w-4xl mx-auto m-0">
            Disclaimer: The information provided on this website is for educational and informational purposes only and does not constitute professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
          </p>
          <div className="text-xs opacity-60">
            &copy; {new Date().getFullYear()} Dr. Bridget, ND. All rights reserved. Built with care for natural healing.
          </div>
        </div>
      </div>
    </footer>
  );
}
