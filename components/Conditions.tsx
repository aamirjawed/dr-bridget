import React from "react";

interface Specialty {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function Conditions() {
  const specialties: Specialty[] = [
    {
      title: "Hormonal Imbalances",
      description: "Restoring cycle regularities, relieving PMS, and addressing fatigue through comprehensive hormone panels and targeted therapies.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z" />
        </svg>
      )
    },
    {
      title: "PCOS & Endometriosis",
      description: "Root-cause strategies to reduce chronic pelvic pain, improve insulin sensitivity, manage hirsutism, and support fertility.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22a7 7 0 0 0 7-7c0-2.96-1.29-6.7-7-13.82C6.29 8.3 5 12.04 5 15a7 7 0 0 0 7 7z" />
          <path d="M12 18a3 3 0 0 0 3-3c0-1.5-1.5-3-3-5.5-1.5 2.5-3 4-3 5.5a3 3 0 0 0 3 3z" />
        </svg>
      )
    },
    {
      title: "Prenatal & Postpartum Care",
      description: "Nurturing clinical guidance from preconception planning and gestational wellness to postpartum recovery and lactation support.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
          <path d="M18 18H6a4 4 0 0 0-4 4v1h20v-1a4 4 0 0 0-4-4Z" />
          <path d="M12 12v6" />
        </svg>
      )
    },
    {
      title: "Thyroid Disorders",
      description: "Managing hypothyroidism, Hashimoto's, and subclinical thyroid dysfunctions to restore vital energy, healthy metabolism, and mental clarity.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v16" />
          <path d="M12 12c-2.5-3-5.5-4-8-2s-2.5 5 0 7 5.5 1 8-2Z" />
          <path d="M12 12c2.5-3 5.5-4 8-2s2.5 5 0 7-5.5 1-8-2Z" />
        </svg>
      )
    },
    {
      title: "Metabolic Syndrome & Weight",
      description: "Optimizing insulin pathways, managing weight shifts, regulating lipids, and promoting metabolic health through custom nutrition protocols.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      )
    },
    {
      title: "Perimenopause & Menopause",
      description: "Guiding women smoothly through this natural transition, addressing hot flashes, mood changes, insomnia, and bone health preservation.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          <path d="M2 12h20" />
        </svg>
      )
    }
  ];

  return (
    <section id="specialties" className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 w-full">
        
        {/* Section Header - Left aligned, clean editorial style */}
        <div className="max-w-3xl mb-20">
          <span className="text-sage font-bold tracking-widest text-xs uppercase mb-3 block">
            Clinical Scope
          </span>
          <h2 className="font-serif text-3xl md:text-[44px] font-medium text-forest mb-5 leading-tight">
            What We Specialize In
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl">
            Empowering your wellness journey with focused, scientific, and natural healing methods for complex health conditions.
          </p>
        </div>

        {/* 6-Column Minimalist Grid (No Cards, Generous Spacing) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {specialties.map((item, index) => (
            <div
              className="flex flex-col items-start"
              key={index}
            >
              {/* Clean, simple icon placement directly above heading */}
              <div className="text-sage mb-4 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-serif text-xl font-semibold text-forest mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-0">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
