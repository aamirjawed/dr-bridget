import React from "react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function Faq() {
  const faqs: FaqItem[] = [
    {
      question: "What is a naturopathic doctor?",
      answer: "A Naturopathic Doctor (ND) is a primary care provider trained at an accredited, four-year post-graduate naturopathic medical school. We combine conventional medical sciences (diagnostics, pharmacology, lab analysis) with natural therapies (clinical nutrition, botanical medicine, lifestyle coaching). Our focus is on treating the underlying root causes of illness rather than simply masking symptoms."
    },
    {
      question: "Do you accept insurance?",
      answer: "Naturopathic consultations are typically not directly covered by major health insurance plans. However, we can provide you with a detailed 'superbill' (an itemized receipt with medical codes) that you can submit to your insurance provider for potential out-of-network reimbursement. Many patients also successfully use their Health Savings Account (HSA) or Flexible Spending Account (FSA) funds to pay for visits and prescribed supplements."
    },
    {
      question: "How is this different from conventional medicine?",
      answer: "Conventional medicine often focuses on managing symptoms using pharmaceuticals or surgery. Naturopathic medicine focuses on identifying and resolving the root imbalances causing those symptoms. We look at the body as an interconnected system rather than a set of isolated organs, spend significantly more time with patients (typically 60-90 minutes for initial visits), and emphasize preventative lifestyle changes."
    },
    {
      question: "Do you offer telehealth appointments?",
      answer: "Yes, we offer secure, HIPAA-compliant telehealth appointments for patients. Whether you prefer the convenience of consultations from your home or live too far from our physical clinic, we can conduct consultations, order laboratory tests, review results, and send your customized treatment plans electronically."
    },
    {
      question: "What lab tests do you run?",
      answer: "We offer conventional blood work as well as specialized functional testing. This includes comprehensive thyroid panels (TSH, Free T3, Free T4, antibodies), salivary or urinary hormone mappings (like the DUTCH test), food sensitivity testing, gut microbiome stool tests, nutritional deficiency profiles, and metabolic screening markers like fasting insulin and HbA1c."
    },
    {
      question: "How long until I see results?",
      answer: "Because we focus on root-cause healing and correcting deep imbalances, progress is a journey. Some patients notice improvements in energy and sleep within the first 2 to 4 weeks of starting their plan. For chronic conditions, hormonal regulation, or metabolic shifts, it typically takes 3 to 6 months of consistent adjustments and clinical support to achieve lasting, optimal results."
    }
  ];

  return (
    <section className="bg-warm-ivory py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 w-full">
        
        {/* Section Header - Editorial style */}
        <div className="max-w-3xl mb-20 mx-auto text-center">
          <span className="text-sage font-bold tracking-widest text-xs uppercase mb-3 block">
            Faq
          </span>
          <h2 className="font-serif text-3xl md:text-[44px] font-medium text-forest mb-5 leading-tight">
            Common Questions
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            Have questions about how naturopathic medicine works? Find answers below, or reach out to us directly.
          </p>
        </div>

        {/* Minimalist Borderless Accordion (Divided by single lines) */}
        <div className="max-w-[800px] mx-auto border-t border-sage/15">
          {faqs.map((faq, index) => (
            <details
              className="faq-item group bg-transparent border-b border-sage/15 overflow-hidden transition-all duration-300"
              key={index}
            >
              <summary className="faq-summary flex items-center justify-between py-6 font-serif text-lg md:text-xl font-medium text-forest cursor-pointer select-none hover:text-sage transition-colors duration-200">
                <span>{faq.question}</span>
                {/* Clean inline SVG arrow indicator */}
                <span className="text-sage w-5 h-5 flex items-center justify-center transition-transform duration-300 group-open:rotate-180">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </summary>
              <div className="faq-content pb-6 text-charcoal/80 text-[15px] leading-relaxed">
                <p className="m-0">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
