import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronRight, BadgeDollarSign, ArrowRight, Sparkles } from "lucide-react";
import { AnimatedGoldLine, TextReveal, MagneticHover, AnimatedCounter } from "./AnimationUtils";

const ConsultaSection = () => {
  const [showPrice, setShowPrice] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="consulta" className="section-padding relative">
      <div className="glow-orb w-[300px] h-[300px] top-0 right-1/4 animate-pulse-glow" />
      <div className="max-w-3xl mx-auto text-center relative z-10" ref={ref}>
        <motion.span
          initial={{ opacity: 0, y: 10, letterSpacing: "0em" }}
          animate={inView ? { opacity: 1, y: 0, letterSpacing: "0.3em" } : {}}
          transition={{ duration: 0.8 }}
          className="text-xs font-body uppercase text-primary/60 mb-4 block"
        >
          Información importante
        </motion.span>
        <TextReveal
          text="¿La primera consulta tiene costo?"
          className="font-display text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-4"
          delay={0.2}
        />
        <AnimatedGoldLine className="w-32 mx-auto mt-6 mb-10" />

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-muted-foreground leading-relaxed text-base md:text-lg font-body mb-10 max-w-2xl mx-auto"
        >
          Sí, el costo de la primera consulta depende de la naturaleza del caso y del tipo de asesoría requerida. En algunos casos se realiza una evaluación inicial para conocer la situación jurídica del cliente y determinar la mejor forma de proceder.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <MagneticHover strength={0.2}>
            <button
              onClick={() => setShowPrice(!showPrice)}
              className="relative inline-flex items-center gap-3 px-8 py-4 rounded-xl font-body font-semibold text-sm tracking-wide uppercase transition-all duration-400 bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 hover:border-primary/50 hover:shadow-[0_0_40px_hsl(38_65%_58%/0.12)] group overflow-hidden"
            >
              <motion.div
                className="absolute inset-0"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold-mid) / 0.08), transparent)" }}
              />
              <BadgeDollarSign className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Conocer valor de la consulta</span>
              <motion.div animate={{ rotate: showPrice ? 90 : 0 }} transition={{ duration: 0.3, type: "spring" }} className="relative z-10">
                <ChevronRight className="w-4 h-4" />
              </motion.div>
            </button>
          </MagneticHover>
        </motion.div>

        <AnimatePresence>
          {showPrice && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, scale: 0.95, filter: "blur(10px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10"
            >
              <div className="glass-card-static p-10 relative overflow-hidden">
                {/* Animated border lines */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold-mid) / 0.5), transparent)", transformOrigin: "center" }}
                />
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-[2px]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold-mid) / 0.2), transparent)", transformOrigin: "center" }}
                />

                {/* Background shimmer */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ background: "radial-gradient(ellipse at 50% 50%, hsl(var(--gold-mid) / 0.04), transparent 70%)" }}
                />

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="icon-circle mx-auto mb-6 relative z-10"
                >
                  <Sparkles className="w-7 h-7 text-primary" />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-display text-4xl md:text-5xl font-bold gold-text mb-2 relative z-10"
                >
                  $<AnimatedCounter target="100000" />
                </motion.p>
                <p className="text-primary/60 font-body text-sm uppercase tracking-wider mb-6 relative z-10">
                  Pesos Colombianos
                </p>
                <AnimatedGoldLine className="w-16 mx-auto mb-6" />
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-muted-foreground font-body leading-relaxed max-w-lg mx-auto relative z-10"
                >
                  El precio de la consulta será de cien mil pesos ($100.000), los cuales serán <strong className="text-foreground">abonables a los eventuales honorarios</strong> que se pacten.
                </motion.p>

                <motion.a
                  href="#contacto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="inline-flex items-center gap-2 mt-8 text-primary text-sm font-body font-medium group relative z-10"
                >
                  Agendar consulta
                  <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ConsultaSection;
