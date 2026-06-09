import React from "react";

export default function About() {
  return (
    <section id="about" className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
          {/* Left: Round Doctor Image */}
          <div className="flex justify-center items-center">
            <div className="w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-full overflow-hidden shadow-soft border-8 border-white bg-warm-ivory relative">
              <img
                src="/dr_bridget_portrait.png"
                alt="Dr. Bridget, ND portrait"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Bio Text and Credentials Bar */}
          <div className="flex flex-col">
            <h2 className="font-serif text-3xl md:text-[40px] font-semibold text-forest mb-6 leading-tight">
              Meet Dr. Bridget, ND
            </h2>
            
            <p className="text-charcoal/90 text-base leading-relaxed mb-4">
              My journey into naturopathic medicine began with my own struggle to find answers for persistent hormone imbalances and fatigue. Traditional treatments offered to mask my symptoms, but it wasn't until I explored the root causes—nutrition, thyroid function, and gut health—that I reclaimed my vitality. This transformative experience inspired me to dedicate my life to helping others do the same.
            </p>
            
            <p className="text-charcoal/90 text-base leading-relaxed mb-4">
              As a board-certified naturopathic doctor, I blend evidence-based clinical medicine with nature-derived therapies. I believe that your symptoms are your body's way of communicating. By listening to your whole story and looking at comprehensive diagnostics, we can identify exactly why you feel the way you do, and build a sustainable path forward.
            </p>
            
            <p className="text-charcoal/90 text-base leading-relaxed mb-4">
              I received my Doctorate in Naturopathic Medicine from Bastyr University, followed by specialized residency training focusing on reproductive endocrinology and metabolic health. I hold advanced certifications, including fellowship training in naturopathic endocrinology, ensuring you receive the highest standard of safe, evidence-based care.
            </p>

            <p className="text-charcoal/90 text-base leading-relaxed mb-6">
              When I'm not in the clinic, you'll find me exploring hiking trails, harvesting herbs from my garden, or creating nutrient-dense recipes in my kitchen. I look forward to partnering with you on your path to vibrant health.
            </p>

            {/* Credentials Bar */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-sage/15">
              <div className="flex items-center gap-2 text-sm font-semibold text-forest">
                <svg
                  className="text-sage w-[18px] h-[18px]"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>Licensed in CA</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-forest">
                <svg
                  className="text-sage w-[18px] h-[18px]"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span>Member of AANP</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-forest">
                <svg
                  className="text-sage w-[18px] h-[18px]"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 10v6M2 10v6" />
                  <path d="M6 12h12M6 8h12M6 16h12" />
                </svg>
                <span>Board Certified ND</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
