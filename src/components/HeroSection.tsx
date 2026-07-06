import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-tag", { opacity: 0, y: 20, duration: 0.6 })
        .from(".hero-title", { opacity: 0, y: 40, duration: 1 }, "-=0.3")
        .from(".hero-desc", { opacity: 0, y: 20, duration: 0.6 }, "-=0.5")
        .from(".hero-buttons", { opacity: 0, y: 20, duration: 0.6 }, "-=0.3")
        .from(arrowRef.current, { opacity: 0, duration: 0.5 }, "-=0.2");

      gsap.to(arrowRef.current, {
        y: 10, repeat: -1, yoyo: true, duration: 1, ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/hero.jpg')" }} />
      <div className="absolute inset-0 bg-gradient-earth opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-t from-sol-earth/90 via-transparent to-sol-earth/40" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <p className="hero-tag font-body text-sm tracking-[0.3em] uppercase text-sol-cream/80 mb-6">
          Empowering Communities · Inspiring Minds
        </p>
        <h1 className="hero-title font-display text-5xl md:text-7xl lg:text-8xl text-sol-cream leading-[1.1] mb-8">
          Preparing Youth for{" "}
          <span className="text-gradient-warm italic">Real Life</span>
        </h1>
        <p className="hero-desc font-body text-lg md:text-xl text-sol-cream/70 max-w-2xl mx-auto mb-10">
          School of Life transforms township youth aged 8–25 into self-reliant,
          opportunity-aware individuals through skills, mentorship, and exposure.
        </p>
        <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#programs" className="bg-gradient-warm text-primary-foreground font-body font-semibold px-8 py-4 rounded-lg text-lg hover:opacity-90 transition-opacity">
            Our Programs
          </a>
          <a href="#about" className="border border-sol-cream/30 text-sol-cream font-body font-medium px-8 py-4 rounded-lg text-lg hover:bg-sol-cream/10 transition-colors">
            Learn More
          </a>
        </div>
      </div>

      <div ref={arrowRef} className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <ArrowDown className="text-sol-cream/50" size={28} />
      </div>
    </section>
  );
};

export default HeroSection;
