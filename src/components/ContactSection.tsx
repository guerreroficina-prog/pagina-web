import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, ExternalLink } from "lucide-react";
import { ScrollReveal, AnimatedGoldLine, TextReveal, TiltCard, MagneticHover } from "./AnimationUtils";

const contacts = [
  { icon: Facebook, label: "Facebook", href: "#", value: "Guerrero Abogados", color: "from-blue-500/10 to-blue-600/5" },
  { icon: Instagram, label: "Instagram", href: "#", value: "@guerreroabogados", color: "from-pink-500/10 to-purple-600/5" },
  { icon: MessageCircle, label: "WhatsApp", href: "#", value: "Escríbenos ahora", color: "from-green-500/10 to-green-600/5" },
  { icon: Mail, label: "Correo electrónico", href: "#", value: "contacto@guerreroabogados.com", color: "from-primary/10 to-accent/5" },
];

const offices = [
  { city: "Florencia", address: "Dirección por confirmar", detail: "Sede principal" },
  { city: "Bogotá", address: "Dirección por confirmar", detail: "Sede capital" },
];

const ContactSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contacto" className="section-padding relative">
      <div className="glow-orb w-[400px] h-[400px] bottom-0 left-1/3 animate-pulse-glow" />
      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10, letterSpacing: "0em" }}
            animate={inView ? { opacity: 1, y: 0, letterSpacing: "0.3em" } : {}}
            transition={{ duration: 0.8 }}
            className="text-xs font-body uppercase text-primary/60 mb-4 block"
          >
            Estamos para ayudarle
          </motion.span>
          <TextReveal
            text="Cómo Contactarnos"
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-4"
            delay={0.2}
          />
          <AnimatedGoldLine className="w-32 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {contacts.map((c, i) => (
            <ScrollReveal key={i} delay={i * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
              <TiltCard>
                <a href={c.href} className="glass-card p-6 flex items-center gap-5 group relative overflow-hidden block">
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${c.color}`}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                    transition={{ duration: 0.4 }}
                    className="icon-circle relative z-10 shrink-0"
                  >
                    <c.icon className="w-5 h-5 text-primary" />
                  </motion.div>
                  <div className="relative z-10 flex-1 min-w-0">
                    <span className="block text-xs text-muted-foreground font-body tracking-wide uppercase">{c.label}</span>
                    <span className="block font-display text-foreground font-medium mt-0.5 truncate">{c.value}</span>
                  </div>
                  <motion.div
                    className="relative z-10 shrink-0"
                    whileHover={{ x: 3 }}
                  >
                    <ExternalLink className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary/60 transition-colors" />
                  </motion.div>
                </a>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {offices.map((o, i) => (
            <ScrollReveal key={i} delay={0.5 + i * 0.15} direction="up">
              <TiltCard>
                <div className="glass-card p-6 flex items-center gap-5 relative">
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold-mid) / 0.2), transparent)", transformOrigin: "center" }}
                  />
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="icon-circle shrink-0"
                  >
                    <MapPin className="w-5 h-5 text-primary" />
                  </motion.div>
                  <div>
                    <span className="block text-xs text-primary/60 font-body tracking-wide uppercase">{o.detail}</span>
                    <span className="block font-display text-foreground font-semibold mt-0.5">Sede {o.city}</span>
                    <span className="block text-sm text-muted-foreground font-body mt-1">{o.address}</span>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
