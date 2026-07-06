import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const team = [
  { name: "Zinhle Mhlongo", role: "Director", desc: "Public-facing representative with youth engagement and enterprise insight." },
  { name: "Thulisile Ndlovu", role: "Chairperson", desc: "Strategic oversight and governance leadership with organizational discipline." },
  { name: "Mboniseni Masuku", role: "Deputy Chairperson", desc: "Supports governance processes and board accountability structures." },
  { name: "Tebogo Mamanyoha", role: "Treasurer", desc: "Financial oversight with strong IT and cybersecurity background." },
  { name: "Neo Lekome", role: "Secretary", desc: "Documentation, compliance, and administrative governance." },
];

const TeamSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".team-header", {
        scrollTrigger: { trigger: ".team-header", start: "top 85%" },
        opacity: 0, y: 30, duration: 0.7, ease: "power3.out",
      });
      gsap.from(".team-card", {
        scrollTrigger: { trigger: ".team-card", start: "top 85%" },
        opacity: 0, y: 25, duration: 0.5, stagger: 0.1, ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="team" ref={sectionRef} className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="team-header text-center mb-16">
          <p className="font-body text-sm tracking-[0.2em] uppercase text-primary mb-4">Governance & Leadership</p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-4">
            Meet the <span className="text-gradient-warm italic">Team</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            A five-member board committed to ethical leadership, accountability,
            and long-term institutional sustainability.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member) => (
            <div key={member.name} className="team-card bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow group">
              <div className="w-16 h-16 rounded-full bg-gradient-warm flex items-center justify-center mb-5">
                <span className="font-display text-2xl text-primary-foreground">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <h3 className="font-display text-xl text-foreground mb-1">{member.name}</h3>
              <p className="font-body text-sm font-semibold text-primary mb-3">{member.role}</p>
              <p className="font-body text-sm text-muted-foreground">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
