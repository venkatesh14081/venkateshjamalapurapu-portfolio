import { useRef, useState } from "react";
import { Mail, Phone, Send, MapPin } from "lucide-react";
import { z } from "zod";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_n737duv";
const EMAILJS_TEMPLATE_ID = "template_t0awkch";
const EMAILJS_PUBLIC_KEY = "2Oub4k7ZVCfK-s2VV";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { SectionHeading } from "./SectionHeading";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(1000),
});

const channels = [
  { icon: Mail, label: "Email", value: "venkyismjamalapurapu09@gmail.com", href: "mailto:venkyismjamalapurapu09@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 81797 05982", href: "tel:+918179705982" },
  { icon: GithubIcon, label: "GitHub", value: "@venkatesh14081", href: "https://github.com/venkatesh14081" },
  { icon: LinkedinIcon, label: "LinkedIn", value: "venkatesh-jamalapurapu", href: "https://linkedin.com/in/venkatesh-jamalapurapu/" },
];

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          message: form.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      toast({ title: "Message sent ✨", description: "Thanks! I'll get back to you soon." });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      toast({
        title: "Couldn't send message",
        description: "Please try again or email me directly.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container">
        <SectionHeading eyebrow="Contact" title="Let's build" highlight="something together" subtitle="Have a project, role, or idea in mind? My inbox is always open." />

        <div className="grid lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {/* Channels */}
          <div className="lg:col-span-2 space-y-3">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center gap-4 glass rounded-2xl p-4 hover:shadow-elegant hover:-translate-y-0.5 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <c.icon size={20} className="text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{c.label}</p>
                  <p className="font-medium text-sm truncate">{c.value}</p>
                </div>
              </a>
            ))}
            <div className="glass rounded-2xl p-4 flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin size={16} className="text-primary" /> India · Open to remote
            </div>
          </div>

          {/* Form */}
          <form ref={formRef} onSubmit={submit} className="lg:col-span-3 glass rounded-3xl p-7 space-y-5 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-60 h-60 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
            <div className="grid sm:grid-cols-2 gap-4 relative">
              <div>
                <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block">Name</label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="bg-secondary/50 border-border h-11"
                  maxLength={100}
                />
                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block">Email</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@email.com"
                  className="bg-secondary/50 border-border h-11"
                  maxLength={255}
                />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
              </div>
            </div>
            <div className="relative">
              <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2 block">Message</label>
              <Textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project, role, or idea..."
                rows={5}
                className="bg-secondary/50 border-border resize-none"
                maxLength={1000}
              />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
            </div>
            <Button type="submit" variant="hero" size="lg" disabled={loading} className="w-full sm:w-auto">
              {loading ? "Sending..." : <>Send Message <Send size={16} /></>}
            </Button>
          </form>
        </div>
      </div>

      <footer className="container mt-24 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Jamalapurapu Venkatesh. Crafted with care.</p>
        <p className="font-mono text-xs">Built with React · Tailwind · ✨</p>
      </footer>
    </section>
  );
};
