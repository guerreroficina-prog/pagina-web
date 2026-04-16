import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { User, Briefcase, Scale, ChevronDown, Handshake } from "lucide-react";
import { ScrollReveal, AnimatedGoldLine, TiltCard, MagneticHover, TextReveal } from "./AnimationUtils";

const team = [
  {
    name: "Natali Guerrero Calderón",
    role: "Abogada Fundadora",
    icon: Scale,
    specialties: ["Derecho Contencioso Administrativo", "Derecho Administrativo", "Derecho Penal"],
    description:
      "Abogada egresada de la Universidad de la Amazonia, especialista en Derecho Contencioso Administrativo y Derecho Administrativo. Cuenta con amplia experiencia en la representación y asesoría en procesos judiciales contra el Estado, así como en el manejo de procesos en materia penal, destacándose por su compromiso, rigurosidad jurídica y defensa efectiva de los intereses de sus clientes.",
  },
  {
    name: "Mario Alberto Pajoy Torres",
    role: "Abogado Aliado",
    icon: Briefcase,
    specialties: ["Gerencia Pública", "Control Fiscal", "Procesos Ejecutivos"],
    description:
      "Abogado egresado de la Universidad de la Amazonia, especialista en Gerencia Pública y Control Fiscal. Cuenta con amplia experiencia en el manejo de procesos ejecutivos, posesorios y pensionales, así como en reclamaciones y cobro de seguros de diversa naturaleza. Se destaca por su conocimiento en la gestión de procesos judiciales y su compromiso con la defensa efectiva de los intereses de los clientes.",
  },
  {
    name: "Jonatan Sarmiento Torres",
    role: "Abogado Aliado",
    icon: User,
    specialties: ["Derecho de Tierras", "Derecho Penal", "Propiedad"],
    description:
      "Abogado egresado de la Universidad de la Amazonia, especialista en Derecho de Tierras. Cuenta con amplia experiencia en el manejo de procesos relacionados con la propiedad y regularización de tierras, así como en asuntos de carácter penal. Se destaca por su conocimiento técnico y su compromiso en la defensa de los intereses de sus clientes.",
  },
];

const TeamCard = ({ member, index }: { member: typeof team[0]; index: number }) => {
  const [open, setOpen] = useState(false);

  return (
    <ScrollReveal delay={index * 0.15} direction={index % 2 === 0 ? "left" : "right"} distance={80}>
      <TiltCard>
        <div onClick={() => setOpen(!open)} className="glass-card cursor-pointer group">
          {/* Animated top border */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-[2px]"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 + index * 0.15 }}
            style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold-mid) / 0.4), transparent)", transformOrigin: "center" }}
          />

          <div className="p-6 md:p-8">
            <div className="flex items-start gap-5">
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                transition={{ duration: 0.4 }}
                className="icon-circle shrink-0"
              >
                <member.icon className="w-6 h-6 text-primary" />
              </motion.div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg md:text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                      {member.name}
                    </h3>
                    <motion.p
                      initial={{ width: 0 }}
                      whileInView={{ width: "auto" }}
                      viewport={{ once: true }}
                      className="text-primary/80 text-sm font-body mt-1 overflow-hidden whitespace-nowrap"
                    >
                      {member.role}
                    </motion.p>
                  </div>
                  <motion.div
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.4, type: "spring" }}
                    className="shrink-0 mt-1"
                  >
                    <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </motion.div>
                </div>

                {/* Specialties with staggered animation */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {member.specialties.map((s, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.3 }}
                      whileHover={{ scale: 1.05, borderColor: "hsl(var(--gold-mid) / 0.4)" }}
                      className="text-xs px-3 py-1 rounded-full bg-primary/8 text-primary/70 border border-primary/15 font-body transition-colors"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Expandable content with blur transition */}
            <motion.div
              initial={false}
              animate={{
                height: open ? "auto" : 0,
                opacity: open ? 1 : 0,
                marginTop: open ? 20 : 0,
              }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden"
            >
              <div className="pl-0 md:pl-[76px]">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: open ? 1 : 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="gold-line-left w-16 mb-4 origin-left"
                />
                <motion.p
                  initial={{ filter: "blur(8px)" }}
                  animate={{ filter: open ? "blur(0px)" : "blur(8px)" }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-muted-foreground leading-relaxed font-body text-sm md:text-base"
                >
                  {member.description}
                </motion.p>
              </div>
            </motion.div>
          </div>
        </div>
      </TiltCard>
    </ScrollReveal>
  );
};

const TeamSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="equipo" className="section-padding relative">
      <div className="glow-orb w-[400px] h-[400px] -top-20 -right-20 animate-pulse-glow" />

      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10, letterSpacing: "0em" }}
            animate={inView ? { opacity: 1, y: 0, letterSpacing: "0.3em" } : {}}
            transition={{ duration: 0.8 }}
            className="text-xs font-body uppercase text-primary/60 mb-4 block"
          >
            Profesionales comprometidos
          </motion.span>
          <TextReveal
            text="Nuestro Equipo"
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-4"
            delay={0.2}
          />
          <AnimatedGoldLine className="w-32 mx-auto mt-6" />
        </div>

        <div className="space-y-5">
          {team.map((member, i) => (
            <TeamCard key={i} member={member} index={i} />
          ))}
        </div>

        {/* Aliados */}
        <ScrollReveal delay={0.6} direction="up">
          <div className="mt-10">
            <TiltCard>
              <div className="glass-card p-8 md:p-10 text-center relative">
                <motion.div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold-mid) / 0.3), transparent)", transformOrigin: "center" }}
                />
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  className="icon-circle mx-auto mb-5"
                >
                  <Handshake className="w-6 h-6 text-primary" />
                </motion.div>
                <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground mb-4">
                  Aliados Estratégicos
                </h3>
                <p className="text-muted-foreground leading-relaxed font-body max-w-2xl mx-auto">
                  Guerrero Abogados cuenta con aliados estratégicos en otras áreas profesionales, lo que nos permite brindar un acompañamiento integral. En materia de contaduría pública, trabajamos de la mano con{" "}
                  <motion.span
                    className="text-primary font-semibold inline-block"
                    whileHover={{ scale: 1.05 }}
                  >
                    Yanguas Contador
                  </motion.span>, fortaleciendo nuestros servicios con asesoría contable y financiera especializada.
                </p>
              </div>
            </TiltCard>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TeamSection;
