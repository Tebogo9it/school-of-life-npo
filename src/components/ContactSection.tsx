import { useEffect, useRef } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-left", {
        scrollTrigger: { trigger: ".contact-left", start: "top 80%" },
        opacity: 0, x: -30, duration: 0.7, ease: "power3.out",
      });
      gsap.from(".contact-form", {
        scrollTrigger: { trigger: ".contact-form", start: "top 80%" },
        opacity: 0, x: 30, duration: 0.7, delay: 0.2, ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="section-padding bg-sol-earth text-sol-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="contact-left">
            <p className="font-body text-sm tracking-[0.2em] uppercase text-sol-warm mb-4">Get In Touch</p>
            <h2 className="font-display text-4xl md:text-5xl text-sol-cream mb-6 leading-tight">
              Join Us in Building{" "}
              <span className="italic text-sol-warm">a Better Future</span>
            </h2>
            <p className="font-body text-sol-cream/70 mb-10 leading-relaxed">
              Whether you want to volunteer, partner, donate, or simply learn more —
              we'd love to hear from you. Every connection helps us reach more young people.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-sol-warm/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-sol-warm" size={18} />
                </div>
                <div>
                  <p className="font-body text-sm text-sol-cream/50 mb-1">Email</p>
                  <a href="mailto:SchoolofLife@gmail.org" className="font-body text-sol-cream hover:text-sol-warm transition-colors">SchoolofLife@gmail.org</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-sol-warm/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-sol-warm" size={18} />
                </div>
                <div>
                  <p className="font-body text-sm text-sol-cream/50 mb-1">Phone</p>
                  <a href="tel:0824320527" className="font-body text-sol-cream hover:text-sol-warm transition-colors">082 432 0527</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-sol-warm/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-sol-warm" size={18} />
                </div>
                <div>
                  <p className="font-body text-sm text-sol-cream/50 mb-1">Address</p>
                  <p className="font-body text-sol-cream">02229 Isikwama St, Jabulani,<br />Soweto, 1868</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <form className="bg-sol-cream/5 border border-sol-cream/10 rounded-2xl p-8 backdrop-blur-sm space-y-5">
              <div>
                <label className="font-body text-sm text-sol-cream/60 mb-1.5 block">Name</label>
                <input type="text" placeholder="Your full name" className="w-full bg-sol-cream/10 border border-sol-cream/15 rounded-lg px-4 py-3 font-body text-sol-cream placeholder:text-sol-cream/30 focus:outline-none focus:ring-2 focus:ring-sol-warm/50" />
              </div>
              <div>
                <label className="font-body text-sm text-sol-cream/60 mb-1.5 block">Email</label>
                <input type="email" placeholder="you@example.com" className="w-full bg-sol-cream/10 border border-sol-cream/15 rounded-lg px-4 py-3 font-body text-sol-cream placeholder:text-sol-cream/30 focus:outline-none focus:ring-2 focus:ring-sol-warm/50" />
              </div>
              <div>
                <label className="font-body text-sm text-sol-cream/60 mb-1.5 block">Message</label>
                <textarea rows={4} placeholder="How would you like to get involved?" className="w-full bg-sol-cream/10 border border-sol-cream/15 rounded-lg px-4 py-3 font-body text-sol-cream placeholder:text-sol-cream/30 focus:outline-none focus:ring-2 focus:ring-sol-warm/50 resize-none" />
              </div>
              <button type="submit" className="w-full bg-gradient-warm text-primary-foreground font-body font-semibold py-3.5 rounded-lg hover:opacity-90 transition-opacity text-lg">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
