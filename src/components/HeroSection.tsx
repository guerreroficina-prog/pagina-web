import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import logo from "@/assets/logo.svg";
import heroBg from "@/assets/hero-bg.jpg";
import { Scale, Shield, Award } from "lucide-react";
import { AnimatedCounter, TextReveal, MagneticHover, FloatingElement, AnimatedGoldLine, TiltCard } from "./AnimationUtils";

const stats = [
  { icon: Scale, label: "Áreas del Derecho", value: "6", suffix: "+" },
  { icon: Shield, label: "Compromiso Total", value: "100", suffix: "%" },
  { icon: Award, label: "Equipo Especializado", value: "3", suffix: "+" },
];

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Parallax Background with zoom */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY, scale: bgScale }}>
        <img src={heroBg} alt="" className="w-full h-[130%] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-background/40" />
      </motion.div>

      {/* Animated floating orbs */}
      <FloatingElement speed={1.5} className="absolute top-1/4 left-[15%] z-[1]">
        <div className="w-2 h-2 rounded-full bg-primary/30 blur-[2px]" />
      </FloatingElement>
      <FloatingElement speed={2} direction="down" className="absolute top-1/3 right-[20%] z-[1]">
        <div className="w-3 h-3 rounded-full bg-primary/20 blur-[3px]" />
      </FloatingElement>
      <FloatingElement speed={1} className="absolute bottom-1/3 left-[25%] z-[1]">
        <div className="w-1.5 h-1.5 rounded-full bg-primary/25 blur-[1px]" />
      </FloatingElement>
      <FloatingElement speed={2.5} direction="down" className="absolute top-[60%] right-[10%] z-[1]">
        <div className="w-2.5 h-2.5 rounded-full bg-primary/15 blur-[2px]" />
      </FloatingElement>

      {/* Glow orbs */}
      <div className="glow-orb w-[600px] h-[600px] top-[20%] left-[30%] animate-pulse-glow" />
      <div className="glow-orb w-[300px] h-[300px] bottom-[20%] right-[20%] animate-pulse-glow" style={{ animationDelay: "2s" }} />

      <motion.div style={{ opacity, y: textY }} className="relative z-10 section-padding text-center max-w-5xl mx-auto">
        {/* Logo with glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotateX: 30 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <MagneticHover strength={0.15}>
            <div className="relative inline-block">
              <motion.div
                animate={{ opacity: [0.05, 0.15, 0.05], scale: [1.4, 1.6, 1.4] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 blur-[60px] bg-primary rounded-full"
              />
              <img
                src={logo}
                alt="Guerrero Abogados"
                className="relative w-56 md:w-72 lg:w-80 mx-auto drop-shadow-2xl"
                style={{ filter: "brightness(1.3) contrast(1.1)" }}
              />
            </div>
          </MagneticHover>
        </motion.div>

        {/* Animated gold line */}
        <AnimatedGoldLine className="w-32 mx-auto mb-10" />

        {/* Title with word reveal */}
        <TextReveal
          text="¿Cómo nace Guerrero Abogados?"
          className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-tight gold-text"
          delay={0.6}
        />

        {/* Typewriter-style subtitle */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.05em" }}
          transition={{ delay: 1.2, duration: 1.5, ease: "easeOut" }}
          className="text-elegant text-xl md:text-2xl italic text-muted-foreground mb-10"
        >
          Compromiso, ética y excelencia jurídica
        </motion.p>

        {/* Description with staggered paragraphs */}
        <motion.div className="max-w-3xl mx-auto space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 1 }}
            className="text-secondary-foreground leading-relaxed text-base md:text-lg font-body"
          >
            Guerrero Abogados es una firma jurídica comprometida con la defensa integral de los derechos y la búsqueda de soluciones efectivas para nuestros clientes. Brindamos asesoría y representación en los diferentes ámbitos del ejercicio del derecho, con un enfoque estratégico, ético y profesional.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 1.3 }}
            className="text-muted-foreground leading-relaxed text-base md:text-lg font-body"
          >
            Como firma independiente, trabajamos con dedicación, rigor jurídico y compromiso, orientados al crecimiento constante y a la construcción de relaciones de confianza con quienes depositan en nosotros la defensa de sus intereses.
          </motion.p>
        </motion.div>

        {/* Stats with animated counters and tilt */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 mt-16 max-w-2xl mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.5 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard>
                <MagneticHover strength={0.2}>
                  <div className="glass-card-static p-4 md:p-6 text-center group cursor-default">
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                    >
                      <s.icon className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-2" />
                    </motion.div>
                    <div className="font-display text-xl md:text-2xl font-bold text-foreground">
                      <AnimatedCounter target={s.value} suffix={s.suffix} />
                    </div>
                    <div className="text-xs md:text-sm text-muted-foreground font-body mt-1">{s.label}</div>
                  </div>
                </MagneticHover>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* CTA with glow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="mt-12"
        >
          <MagneticHover strength={0.2}>
            <a
              href="#contacto"
              className="relative inline-flex items-center gap-3 px-8 py-4 rounded-xl font-body font-semibold text-sm tracking-wide uppercase transition-all duration-300 bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 hover:border-primary/60 group overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-primary/5"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold-mid) / 0.1), transparent)" }}
              />
              <span className="relative">Solicitar Consulta</span>
              <motion.span
                className="relative"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </a>
          </MagneticHover>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <a href="#equipo" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <motion.span
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs font-body tracking-widest uppercase"
          >
            Explorar
          </motion.span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-current flex items-start justify-center p-1"
          >
            <motion.div
              animate={{ height: ["4px", "12px", "4px"], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 rounded-full bg-current"
            />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
