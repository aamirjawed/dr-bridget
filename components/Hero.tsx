import React from "react";

export default function Hero() {
  return (
    <section className="bg-warm-ivory text-charcoal pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Decorative organic background blobs and leaf shapes */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-sage/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-[-10%] w-[500px] h-[500px] bg-rose/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text Content (Directly on background, no bulky card) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Elegant text badge */}
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-sage"></span>
              <span className="text-sage font-bold tracking-widest text-[11px] md:text-[12px] uppercase">
                Clinical Naturopathic Medicine
              </span>
            </div>
            
            {/* Heading with italicized accent word for premium, custom feel */}
            <h1 className="font-serif font-medium text-4xl sm:text-5xl md:text-[56px] leading-[1.12] text-forest mb-6">
              Root-Cause Healing for <span className="italic font-normal text-sage">Hormones</span>, Pregnancy & <span className="italic font-normal text-rose">Metabolism</span>
            </h1>
            
            <p className="text-charcoal/80 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
              Science-backed medical care that honors your body's wisdom. Together, we investigate the underlying imbalances to restore your vibrant energy and natural balance.
            </p>
            
            {/* Refined CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 items-center w-full sm:w-auto mb-10">
              <a
                href="#contact"
                className="w-full sm:w-auto py-3.5 px-8 text-center bg-gold hover:bg-gold-hover text-forest font-bold rounded-full shadow-soft hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                Book a Free Discovery Call
              </a>
              <a
                href="#about"
                className="w-full sm:w-auto py-3.5 px-8 text-center border border-sage/30 text-sage hover:bg-sage/5 font-semibold rounded-full hover:-translate-y-0.5 transition-all duration-300"
              >
                Learn About My Approach
              </a>
            </div>
            
            {/* Trust Badges - clean horizontal layout */}
            <div className="flex flex-wrap gap-x-8 gap-y-4 pt-6 border-t border-sage/15 w-full">
              <div className="flex items-center gap-2 text-sm text-forest/90 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="text-sage"
                  strokeWidth="2"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
                <span>Licensed ND</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-forest/90 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="text-sage"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span>10+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-forest/90 font-medium">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="text-sage"
                  strokeWidth="2"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <span>Telehealth Available</span>
              </div>
            </div>
          </div>
          
          {/* Right Column: Visual Frame (Elegant, custom curved borders, not bulky) */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Background design accents */}
            <div className="absolute w-[105%] h-[105%] border border-sage/15 rounded-[40px_100px_40px_100px] -rotate-3 pointer-events-none z-0"></div>
            <div className="absolute w-24 h-24 bg-gold/10 rounded-full z-0 -top-6 -right-6 blur-lg"></div>
            
            {/* Sleek organic crop container */}
            <div className="relative w-full aspect-[4/5] max-w-[380px] sm:max-w-[420px] rounded-[40px_100px_40px_100px] overflow-hidden shadow-soft border border-sage/10 bg-sage/5 z-10 transition-transform duration-500 hover:scale-[1.01]">
              <img
                src="/dr_bridget_portrait.png"
                alt="Dr. Bridget, ND - Licensed Naturopathic Doctor"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
