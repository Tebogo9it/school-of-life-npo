import { useEffect, useRef } from "react";
import { Heart, Eye, Shield, Lightbulb } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const values = [
  { icon: Heart, title: "Belonging", desc: "Creating safe spaces where youth feel seen, valued, and supported." },
  { icon: Eye, title: "Exposure", desc: "Opening doors to opportunities beyond immediate surroundings." },
  { icon: Shield, title: "Resilience", desc: "Building mental strength and self-belief to overcome challenges." },
  { icon: Lightbulb, title: "Activation", desc: "Unlocking the potential that already exists within every young person." },
];

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-left", {
        scrollTrigger: { trigger: ".about-left", start: "top 80%" },
        opacity: 0, x: -40, duration: 0.8, ease: "power3.out",
      });

      gsap.from(".value-card", {
        scrollTrigger: { trigger: ".value-card", start: "top 85%" },
        opacity: 0, y: 30, duration: 0.5, stagger: 0.12, ease: "power3.out",
      });

      gsap.from(".mission-card", {
        scrollTrigger: { trigger: ".mission-card", start: "top 85%" },
        opacity: 0, y: 30, duration: 0.6, stagger: 0.15, ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="about-left">
            <p className="font-body text-sm tracking-[0.2em] uppercase text-primary mb-4">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-6 leading-tight">
              Life skills are just as important as{" "}
              <span className="text-gradient-warm italic">academic education</span>
            </h2>
            <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
              <p>
                School of Life (SOL Hub) is a registered Non-Profit Organisation based in Jabulani, Soweto.
                We empower township youth aged 8–25, including those living with disabilities, through a
                structured, scalable model that combines mindset transformation, skill-building, and exposure.
              </p>
              <p>
                Founded by two directors whose personal experiences shaped its purpose — one who found
                belonging in community youth programs, and another who witnessed the challenges faced by
                young girls without access to basic necessities. Together, they built a bridge between
                school and real life.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="value-card bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <v.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-display text-xl text-foreground mb-2">{v.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-20">
          <div className="mission-card bg-sol-earth rounded-2xl p-10">
            <h3 className="font-display text-2xl text-sol-cream mb-4">Our Mission</h3>
            <p className="font-body text-sol-cream/80 leading-relaxed">
              To transform township youth into self-reliant, opportunity-aware individuals by providing
              structured skills programs, mentorship, exposure, and sustainable community engagement.
            </p>
          </div>
          <div className="mission-card bg-secondary rounded-2xl p-10">
            <h3 className="font-display text-2xl text-secondary-foreground mb-4">Our Vision</h3>
            <p className="font-body text-secondary-foreground/80 leading-relaxed">
              To be a recognized national network of youth empowerment hubs that fosters leadership,
              economic participation, and creativity across South Africa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
