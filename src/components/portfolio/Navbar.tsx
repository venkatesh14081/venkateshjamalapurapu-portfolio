import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className={`container transition-all ${scrolled ? "" : ""}`}>
          <nav
            className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${
              scrolled ? "glass shadow-card" : ""
            }`}
          >
            <a href="#home" className="font-display text-xl font-bold">
              <span className="gradient-text">Venkatesh</span>
              <span className="text-primary">.</span>
            </a>

            <ul className="hidden lg:flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors relative group"
                  >
                    {l.label}
                    <span className="absolute bottom-1 left-3 right-3 h-px bg-gradient-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden lg:flex items-center gap-3">
              <ThemeToggle />
              <Button asChild variant="hero" size="sm">
                <a href="#contact">Hire Me</a>
              </Button>
            </div>

            <div className="lg:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                className="p-2 text-foreground"
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </nav>

          {open && (
            <div className="lg:hidden mt-2 glass rounded-2xl p-4 animate-fade-up">
              <ul className="flex flex-col gap-1">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block px-3 py-2 rounded-lg hover:bg-secondary text-sm"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Button asChild variant="hero" size="sm" className="w-full mt-2">
                    <a href="#contact" onClick={() => setOpen(false)}>Hire Me</a>
                  </Button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </header>

      <div className="fixed top-0 left-0 right-0 h-0.5 z-[60] bg-transparent">
        <div
          className="h-full bg-gradient-primary transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </>
  );
};
