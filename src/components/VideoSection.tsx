import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";
import { ScrollReveal, AnimatedGoldLine, TextReveal, TiltCard, MagneticHover } from "./AnimationUtils";

const VideoSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="trabajo" className="section-padding relative">
      <div className="glow-orb w-[400px] h-[400px] top-0 right-0 animate-pulse-glow" />
      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10, letterSpacing: "0em" }}
            animate={inView ? { opacity: 1, y: 0, letterSpacing: "0.3em" } : {}}
            transition={{ duration: 0.8 }}
            className="text-xs font-body uppercase text-primary/60 mb-4 block"
          >
            Casos y resultados
          </motion.span>
          <TextReveal
            text="Nuestro Trabajo"
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-4"
            delay={0.2}
          />
          <AnimatedGoldLine className="w-32 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <ScrollReveal key={i} delay={i * 0.12} direction={i % 2 === 0 ? "right" : "left"}>
              <TiltCard>
                <div className="glass-card aspect-video flex items-center justify-center group cursor-pointer relative">
                  {/* Animated grid pattern */}
                  <motion.div
                    className="absolute inset-0 opacity-[0.02]"
                    animate={{ backgroundPosition: ["0px 0px", "24px 24px"] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    style={{
                      backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--gold-mid)) 1px, transparent 0)`,
                      backgroundSize: '24px 24px',
                    }}
                  />

                  <div className="flex flex-col items-center gap-4 text-muted-foreground group-hover:text-primary transition-all duration-500 relative z-10">
                    <MagneticHover strength={0.3}>
                      <div className="relative">
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          className="w-20 h-20 rounded-full flex items-center justify-center relative"
                          style={{
                            background: 'linear-gradient(135deg, hsl(var(--gold-mid) / 0.12), hsl(var(--gold-dark) / 0.05))',
                            border: '1.5px solid hsl(var(--gold-mid) / 0.25)',
                          }}
                        >
                          <Play className="w-8 h-8 ml-1" />
                        </motion.div>
                        {/* Multiple pulse rings */}
                        <div className="absolute inset-0 rounded-full border border-primary/15 animate-ping opacity-20" />
                        <motion.div
                          className="absolute inset-[-4px] rounded-full border border-primary/10"
                          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0, 0.2] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        />
                      </div>
                    </MagneticHover>
                    <div className="text-center">
                      <span className="text-sm font-body font-medium block">Video {i}</span>
                      <motion.span
                        animate={{ opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-xs text-muted-foreground/60 font-body"
                      >
                        Próximamente
                      </motion.span>
                    </div>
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

export default VideoSection;
