import { Hero } from "./components/Hero";
import { PortfolioGrid, AboutSection, ContactSection } from "./components/Portfolio";

export default function Page() {
  return (
    <main className="relative">
      <section id="home" className="min-h-screen">
        <Hero />
      </section>

      <section id="about" className="section-pad py-24 md:py-32">
        <AboutSection />
      </section>

      <section id="work" className="section-pad py-24 md:py-32">
        <PortfolioGrid />
      </section>

      <section id="contact" className="section-pad py-24 md:py-32 pb-28 md:pb-32">
        <ContactSection />
      </section>
    </main>
  );
}
