import React from "react";

interface ServiceColumn {
  number: string;
  title: string;
  description: string;
  items: string[];
  linkText: string;
  accentColor: string; // for subtle highlights
}

export default function Services() {
  const serviceColumns: ServiceColumn[] = [
    {
      number: "I",
      title: "Hormonal Health",
      description: "Restoring physiological rhythm and cycle regularities through comprehensive endocrine profiling.",
      items: [
        "Polycystic Ovary Syndrome (PCOS) management",
        "Estrogen dominance & PMS resolution",
        "Adrenal profiling & cortisol mapping",
        "Advanced DUTCH hormonal diagnostics"
      ],
      linkText: "Explore Hormone Programs",
      accentColor: "text-sage"
    },
    {
      number: "II",
      title: "Pregnancy & Prenatal",
      description: "Nurturing clinical care spanning preconception health through postpartum recovery.",
      items: [
        "Preconception optimization & fertility support",
        "Trimester-specific wellness guidance",
        "Postpartum physical & hormonal recovery",
        "Gestational health & botanical safety reviews"
      ],
      linkText: "Explore Prenatal Care",
      accentColor: "text-rose"
    },
    {
      number: "III",
      title: "Metabolic Health",
      description: "Addressing metabolic resistance and thyroid function to restore cellular energy.",
      items: [
        "Insulin sensitivity & blood sugar regulation",
        "Comprehensive thyroid optimization (T3, T4, Antibodies)",
        "Healthy weight transitions & gut health connection",
        "Cardiovascular risk assessments & lipid care"
      ],
      linkText: "Explore Metabolic Programs",
      accentColor: "text-gold"
    }
  ];

  return (
    <section id="services" className="bg-warm-ivory py-24 md:py-32 border-t border-b border-sage/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 w-full">
        
        {/* Section Header - Editorial style */}
        <div className="max-w-3xl mb-20">
          <span className="text-sage font-bold tracking-widest text-xs uppercase mb-3 block">
            Clinical Programs
          </span>
          <h2 className="font-serif text-3xl md:text-[44px] font-medium text-forest mb-5 leading-tight">
            Specialized Areas of Focus
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl">
            We provide structured, research-backed naturopathic programs. Each treatment plan is built on advanced functional laboratory testing and personalized clinical therapies.
          </p>
        </div>

        {/* 3-Column Editorial Grid (No Cards, No Shadows, Clean Dividers) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {serviceColumns.map((col, index) => (
            <div 
              key={index}
              className={`flex flex-col pt-8 lg:pt-0 lg:px-4 ${
                index > 0 ? "lg:border-l lg:border-sage/15 border-t lg:border-t-0 border-sage/15" : ""
              }`}
            >
              {/* Roman numeral marker */}
              <span className="font-serif italic text-2xl text-sage/40 mb-4 block">
                {col.number}
              </span>
              
              {/* Title */}
              <h3 className="font-serif text-2xl md:text-[28px] font-medium text-forest mb-4">
                {col.title}
              </h3>
              
              {/* Intro Description */}
              <p className="text-charcoal/80 text-sm leading-relaxed mb-8">
                {col.description}
              </p>
              
              {/* Clean text list with subtle dash bullet points */}
              <ul className="list-none p-0 m-0 flex-grow flex flex-col gap-4 mb-10">
                {col.items.map((item, idx) => (
                  <li className="flex items-start gap-3 text-sm text-charcoal/90" key={idx}>
                    <span className="text-sage/60 mt-[8px] block w-1.5 h-[1px] bg-sage flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              {/* Elegant Text Link */}
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 font-semibold text-[14px] text-sage hover:text-forest transition-colors duration-200 mt-auto w-max group"
              >
                <span>{col.linkText}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
