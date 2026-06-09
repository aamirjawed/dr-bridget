import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Conditions from "@/components/Conditions";
import About from "@/components/About";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* 1. Navigation Bar (Sticky) */}
      <Navbar />

      {/* Main Sections Wrapper */}
      <main>
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Conditions We Treat (Icon Grid) */}
        <Conditions />

        {/* 4. About the Doctor */}
        <About />

        {/* 5. Services Section (3-Column Cards) */}
        <Services />

        {/* 6. How It Works (Step-by-Step Process) */}
        <HowItWorks />

        {/* 7. Testimonials / Patient Stories */}
        <Testimonials />

        {/* 8. Blog / Resources Preview */}
        {/* <Blog /> */}

        {/* 9. FAQ Section (Accordion) */}
        <Faq />

        {/* 10. Booking / Contact CTA Section */}
        <Contact />
      </main>

      {/* 11. Footer */}
      <Footer />
    </>
  );
}
