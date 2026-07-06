import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background/60 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="School of Life" className="h-10 w-auto" />
        </a>
        <p className="font-body text-sm">
          Reg/325-146 · Registered NPO under NPO Act No. 71 of 1997
        </p>
        <p className="font-body text-sm">
          © {new Date().getFullYear()} School of Life. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
