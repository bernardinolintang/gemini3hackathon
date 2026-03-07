import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import WorldPreview from "@/components/landing/WorldPreview";
import CTA from "@/components/landing/CTA";

const Landing = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <WorldPreview />
      <CTA />
      <footer className="py-12 px-6 text-center">
        <p className="text-muted-foreground text-xs tracking-widest uppercase">
          Nexus — Your AI finds your people
        </p>
      </footer>
    </div>
  );
};

export default Landing;
