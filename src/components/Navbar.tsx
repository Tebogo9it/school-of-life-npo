import { useState, useRef, useEffect } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileMenuRef.current) return;
    if (open) {
      gsap.fromTo(mobileMenuRef.current,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.4, ease: "power3.out" }
      );
    } else {
      gsap.to(mobileMenuRef.current, { height: 0, opacity: 0, duration: 0.3, ease: "power3.in" });
    }
  }, [open]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-sol-earth/90 backdrop-blur-md border-b border-sol-earth/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="School of Life" className="h-10 w-auto" />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="font-body text-sm font-medium text-sol-cream/80 hover:text-sol-cream transition-colors">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="bg-gradient-warm text-primary-foreground font-body text-sm font-semibold px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity">
            Get Involved
          </a>
        </div>

        <button className="md:hidden text-sol-cream" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div ref={mobileMenuRef} className="md:hidden overflow-hidden bg-sol-earth border-b border-sol-earth/20" style={{ height: 0, opacity: 0 }}>
        <div className="flex flex-col gap-4 px-6 py-6">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="font-body text-lg text-sol-cream/90 hover:text-sol-cream">
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="bg-gradient-warm text-primary-foreground font-body font-semibold px-5 py-3 rounded-lg text-center">
            Get Involved
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
