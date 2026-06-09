import React from "react";

interface Article {
  title: string;
  category: string;
  tagClass: string;
  excerpt: string;
  gradient: string;
  date: string;
}

export default function Blog() {
  const articles: Article[] = [
    {
      title: "Understanding Cortisol: The Link Between Stress and Hormonal Balance",
      category: "Hormones",
      tagClass: "text-sage bg-sage/10",
      excerpt: "Learn how the stress hormone cortisol interacts directly with estrogen and progesterone pathways, causing fatigue and cycle disruptions, and how to balance it naturally.",
      gradient: "from-sage/15 to-forest/25",
      date: "May 28, 2026"
    },
    {
      title: "Nutritional Foundations for a Healthy Pregnancy: First Trimester Guidelines",
      category: "Pregnancy",
      tagClass: "text-rose bg-rose/10",
      excerpt: "An evidence-based overview of critical micronutrients, herbal support, and gentle foods to help navigate morning sickness while supporting early gestational growth.",
      gradient: "from-rose/15 to-rose/30",
      date: "May 14, 2026"
    },
    {
      title: "Reversing Insulin Resistance: A Functional Naturopathic Protocol",
      category: "Metabolic Health",
      tagClass: "text-gold bg-gold/15",
      excerpt: "Forget caloric restriction. Discover how optimizing sleep, tailoring your carbohydrate timing, and using targeted botanical support can restore cellular insulin sensitivity.",
      gradient: "from-gold/15 to-gold/30",
      date: "April 30, 2026"
    }
  ];

  return (
    <section id="blog" className="bg-white py-24 md:py-32">
      <div className="container mx-auto px-6 w-full">
        
        {/* Section Header - Editorial style */}
        <div className="max-w-3xl mb-20">
          <span className="text-sage font-bold tracking-widest text-xs uppercase mb-3 block">
            Wellness Journal
          </span>
          <h2 className="font-serif text-3xl md:text-[44px] font-medium text-forest mb-5 leading-tight">
            From the Clinical Journal
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl">
            Read educational insights, nutritional guides, and evidence-based wellness articles written by Dr. Bridget.
          </p>
        </div>

        {/* Blog Grid - Borderless magazine style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {articles.map((article, index) => (
            <article
              className="flex flex-col group cursor-pointer"
              key={index}
            >
              {/* Blog Image Container with Zoom effect on hover */}
              <div className="relative h-[240px] w-full rounded-2xl overflow-hidden mb-6 border border-sage/10 bg-warm-ivory">
                <div className={`w-full h-full bg-gradient-to-br ${article.gradient} flex flex-col items-center justify-center p-8 text-center text-forest transition-transform duration-500 group-hover:scale-105`}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-40 mb-2"
                  >
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                    <path d="M6 6h10M6 10h10" />
                  </svg>
                  <span className="text-[10px] font-bold tracking-widest opacity-80 uppercase">
                    Read Journal
                  </span>
                  <img src={undefined} alt={article.title} className="hidden" />
                </div>
              </div>

              {/* Blog Metadata & Typography */}
              <div className="flex flex-col flex-grow">
                {/* Meta details row */}
                <div className="flex items-center gap-3 mb-3">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase ${article.tagClass}`}>
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    {article.date}
                  </span>
                </div>
                
                {/* Title */}
                <h3 className="font-serif text-xl md:text-22 font-semibold text-forest mb-3 leading-snug group-hover:text-sage transition-colors duration-200">
                  {article.title}
                </h3>
                
                {/* Excerpt */}
                <p className="text-gray-500 text-[14px] leading-relaxed mb-5 flex-grow">
                  {article.excerpt}
                </p>
                
                {/* Link */}
                <span className="inline-flex items-center gap-1.5 font-bold text-xs text-sage group-hover:text-forest transition-colors duration-200">
                  <span>Read Article</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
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
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
