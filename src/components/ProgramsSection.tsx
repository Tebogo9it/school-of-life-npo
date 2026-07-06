import { useEffect, useRef } from "react";
import { Recycle, Sprout, Palette } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    icon: Recycle, title: "E-Waste Sustainability", tag: "Flagship Program",
    image: "/images/ewaste.jpg",
    desc: "Collecting, educating, and recycling electronic waste — generating resources to sustain the NPO while building environmental awareness.",
    skills: ["Systems thinking", "Tech awareness", "Environmental consciousness", "Resource management"],
  },
  {
    icon: Sprout, title: "Agriculture Skills", tag: "Enterprise & Food Security",
    image: "/images/agriculture.jpg",
    desc: "Equipping youth with practical, income-generating agricultural skills through learnerships, mentoring, and market linkages.",
    skills: ["Food production", "Enterprise thinking", "Market participation", "Cooperative business"],
  },
  {
    icon: Palette, title: "Creative Arts & Talent", tag: "Expression & Industry",
    image: "/images/creative-arts.jpg",
    desc: "Nurturing artistic skills, creative entrepreneurship, and personal branding to open pathways into creative industries.",
    skills: ["Visual arts", "Performance", "Personal branding", "Creative entrepreneurship"],
  },
];

const ProgramsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".programs-header", {
        scrollTrigger: { trigger: ".programs-header", start: "top 85%" },
        opacity: 0, y: 30, duration: 0.7, ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".program-row").forEach((row) => {
        gsap.from(row, {
          scrollTrigger: { trigger: row, start: "top 80%" },
          opacity: 0, y: 40, duration: 0.8, ease: "power3.out",
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="programs" ref={sectionRef} className="section-padding bg-sol-cream">
      <div className="max-w-7xl mx-auto">
        <div className="programs-header text-center mb-16">
          <p className="font-body text-sm tracking-[0.2em] uppercase text-primary mb-4">What We Do</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Three Engines of <span className="text-gradient-warm italic">Change</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto">
            Our interconnected development pathways prepare youth for entrepreneurship,
            corporate employment, and creative sectors.
          </p>
        </div>

        <div className="space-y-16">
          {programs.map((program, i) => (
            <div key={program.title} className={`program-row grid lg:grid-cols-2 gap-10 items-center`}>
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative rounded-2xl overflow-hidden aspect-[16/10]">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-warm text-primary-foreground font-body text-xs font-semibold px-3 py-1.5 rounded-full">
                      {program.tag}
                    </span>
                  </div>
                </div>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <program.icon className="text-primary" size={20} />
                  </div>
                  <h3 className="font-display text-3xl text-foreground">{program.title}</h3>
                </div>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">{program.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {program.skills.map((skill) => (
                    <span key={skill} className="font-body text-xs font-medium bg-background border border-border px-3 py-1.5 rounded-full text-muted-foreground">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
