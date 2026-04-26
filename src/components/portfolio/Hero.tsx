import { useEffect, useState } from "react";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import venkatesh from "@/assets/venkatesh.jpg";

const roles = [
  "Full-Stack Developer",
  "MERN Stack Enthusiast",
  "Problem Solver",
  "ML Explorer",
];

export const Hero = () => {
  const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const speed = deleting ? 50 : 90;
    const timeout = setTimeout(() => {
      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), 1400);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setRoleIdx((roleIdx + 1) % roles.length);
        return;
      }
      setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIdx]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-float-slow" />
        <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-accent/20 blur-3xl animate-float" />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-primary-glow/10 blur-3xl" />
      </div>

      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-7 animate-fade-up">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <Sparkles size={12} className="text-primary" />
            Available for opportunities
          </div>

          <div className="space-y-3">
            <p className="font-mono text-sm text-primary">Hello, I'm</p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Jamalapurapu
              <br />
              <span className="gradient-text animate-shimmer">Venkatesh</span>
            </h1>
            <div className="font-mono text-lg sm:text-xl text-muted-foreground h-8">
              <span className="text-accent">&gt;</span> {text}
              <span className="inline-block w-[2px] h-5 bg-primary ml-1 animate-blink translate-y-1" />
            </div>
          </div>

          <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed">
            Computer Science student crafting modern web experiences with the MERN stack
            and exploring machine learning for speech processing. I love turning real-world
            problems into clean, user-centric products.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg">
              <a href="#projects">
                View Projects <ArrowRight size={16} />
              </a>
            </Button>
            <Button asChild variant="glass" size="lg">
              <a href="#contact">
                <Mail size={16} /> Contact Me
              </a>
            </Button>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Find me</span>
            <div className="h-px flex-1 max-w-12 bg-border" />
            <a href="https://github.com/venkatesh14081" target="_blank" rel="noreferrer" className="p-2.5 glass rounded-full hover:text-primary hover:scale-110 transition-all">
              <GithubIcon width={18} height={18} />
            </a>
            <a href="https://linkedin.com/in/venkatesh-jamalapurapu/" target="_blank" rel="noreferrer" className="p-2.5 glass rounded-full hover:text-primary hover:scale-110 transition-all">
              <LinkedinIcon width={18} height={18} />
            </a>
            <a href="mailto:venkyismjamalapurapu09@gmail.com" className="p-2.5 glass rounded-full hover:text-primary hover:scale-110 transition-all">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Profile visual */}
        <div className="relative flex justify-center lg:justify-end animate-fade-up [animation-delay:200ms]">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            {/* Rotating gradient ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-primary blur-2xl opacity-40 animate-pulse-glow" />
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-primary via-accent to-primary-glow opacity-70 animate-[spin_8s_linear_infinite]" style={{ maskImage: 'radial-gradient(circle, transparent 65%, black 66%)', WebkitMaskImage: 'radial-gradient(circle, transparent 65%, black 66%)' }} />

            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-background shadow-elegant">
              <img src={venkatesh} alt="Jamalapurapu Venkatesh" className="w-full h-full object-cover" />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -left-6 glass rounded-2xl px-4 py-3 animate-float">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center text-lg">⚛️</div>
                <div>
                  <p className="text-xs font-semibold">MERN</p>
                  <p className="text-[10px] text-muted-foreground">Stack Dev</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 animate-float [animation-delay:1.5s]">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-accent flex items-center justify-center text-lg">🧠</div>
                <div>
                  <p className="text-xs font-semibold">ML / AI</p>
                  <p className="text-[10px] text-muted-foreground">Speech</p>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-10 glass rounded-2xl px-3 py-2 animate-float [animation-delay:0.8s] hidden sm:block">
              <p className="text-xs font-mono"><span className="text-primary">+</span> 4 Projects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
