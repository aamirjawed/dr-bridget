import React from "react";

interface Testimonial {
  quote: string;
  name: string;
  condition: string;
  rating: number;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      quote: "After years of being told my exhaustion and cycles were 'normal', Dr. Bridget listened. She uncovered subclinical thyroid dysregulation and a severe nutrient deficiency. Within months of following her plan, I have my focus and stamina back.",
      name: "Sarah M.",
      condition: "Thyroid & Fatigue Support",
      rating: 5
    },
    {
      quote: "My husband and I spent over a year trying to conceive. Dr. Bridget created a detailed preconception roadmap for both of us, focusing on egg quality and metabolic markers. I am now 24 weeks pregnant with a healthy baby girl!",
      name: "Emily R.",
      condition: "Fertility Support",
      rating: 5
    },
    {
      quote: "Managing my PCOS used to feel like a constant uphill battle with weight and mood swings. Dr. Bridget's functional lab testing took the guessing out of it. Her nutrition plan and herbal protocol completely transformed my symptoms.",
      name: "Jessica T.",
      condition: "PCOS & Metabolic Health",
      rating: 5
    }
  ];

  return (
    <section className="bg-warm-ivory py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 w-full">
        
        {/* Section Header - Editorial style */}
        <div className="max-w-3xl mb-20">
          <span className="text-sage font-bold tracking-widest text-xs uppercase mb-3 block">
            Patient Stories
          </span>
          <h2 className="font-serif text-3xl md:text-[44px] font-medium text-forest mb-5 leading-tight">
            Real Results, Real People
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl">
            Hear from our patients who have reclaimed their hormones, metabolic health, and general vitality under our care.
          </p>
        </div>

        {/* Minimalist Testimonial Grid (No Cards, No Shadows, Open Typography) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {testimonials.map((t, index) => (
            <div
              className={`flex flex-col pt-8 lg:pt-0 ${
                index > 0 ? "lg:border-l lg:border-sage/15 border-t lg:border-t-0 border-sage/15" : ""
              } lg:px-6`}
              key={index}
            >
              {/* Large Editorial Quotation Mark */}
              <span className="font-serif text-5xl text-rose/30 leading-none mb-2 block">
                “
              </span>
              
              {/* Quote Text */}
              <blockquote className="font-serif italic text-lg leading-relaxed text-forest mb-6 flex-grow">
                {t.quote}
              </blockquote>
              
              {/* Patient Details */}
              <div className="border-t border-sage/15 pt-4 flex flex-col mt-auto">
                <span className="font-semibold text-sm text-charcoal">{t.name}</span>
                <span className="text-xs text-rose font-bold tracking-wider uppercase mt-1">
                  {t.condition}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
