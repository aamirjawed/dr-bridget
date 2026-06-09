import React from "react";

interface Step {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function HowItWorks() {
  const steps: Step[] = [
    {
      number: "01",
      title: "Discovery Call",
      description: "A 15-minute consultation to chat about your symptoms, discuss health goals, and determine if our clinical approach aligns with your needs.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      )
    },
    {
      number: "02",
      title: "Functional Testing",
      description: "We run specialized lab panels (hormones, thyroid, nutrition, gut) to map your unique biochemistry and discover root imbalances.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 16.5c-1.5 1.25-2.5 3-2.5 5h20c0-2-1-3.75-2.5-5" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2Z" />
          <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0" />
        </svg>
      )
    },
    {
      number: "03",
      title: "Targeted Protocol",
      description: "You'll receive a detailed, custom roadmap combining botanical medicine, nutrition guidelines, supplements, and lifestyle modifications.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      )
    },
    {
      number: "04",
      title: "Clinical Support",
      description: "Follow-up consultations track your progress, re-evaluate labs, and adjust your plan as your body heals and your energy returns.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      )
    }
  ];

  return (
    <section id="how-it-works" className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 xl:px-20 w-full">
        
        {/* Section Header - Editorial style */}
        <div className="max-w-3xl mb-20">
          <span className="text-sage font-bold tracking-widest text-xs uppercase mb-3 block">
            The Process
          </span>
          <h2 className="font-serif text-3xl md:text-[44px] font-medium text-forest mb-5 leading-tight">
            Your Path to Reclaiming Health
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl">
            Our patient journey is designed to be supportive, structured, and focused entirely on understanding your body's root needs.
          </p>
        </div>

        {/* Minimalist Timeline Grid (No bulky cards, no connecting lines) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {steps.map((step, index) => (
            <div className="flex flex-col items-start" key={index}>
              {/* Header row containing Number and Icon */}
              <div className="flex items-baseline justify-between w-full border-b border-sage/10 pb-4 mb-5">
                <span className="font-serif text-3xl md:text-4xl font-semibold text-sage/40 italic">
                  {step.number}
                </span>
                <div className="text-sage">
                  {step.icon}
                </div>
              </div>
              
              {/* Text */}
              <h3 className="font-serif text-lg font-bold text-forest mb-3">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
