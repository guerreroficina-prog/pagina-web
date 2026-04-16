import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal, AnimatedGoldLine, TextReveal } from "./AnimationUtils";

const faqs = [
  { q: "¿Qué tipos de casos atiende Guerrero Abogados?", a: "En Guerrero Abogados brindamos asesoría y representación jurídica en diversas áreas del derecho, incluyendo derecho administrativo y contencioso administrativo, procesos contra el Estado, asuntos penales, procesos ejecutivos, temas de tierras, procesos posesorios y reclamaciones pensionales. Nuestro equipo analiza cada caso de manera personalizada para ofrecer la mejor estrategia jurídica." },
  { q: "¿Cómo puedo solicitar una consulta jurídica?", a: "Puede solicitar una consulta jurídica comunicándose con nosotros a través de nuestros canales de contacto, como correo electrónico, teléfono o WhatsApp. Nuestro equipo evaluará su solicitud y coordinará una cita para brindarle la asesoría correspondiente." },
  { q: "¿Guerrero Abogados atiende casos fuera de mi ciudad?", a: "Sí. En Guerrero Abogados atendemos casos en diferentes ciudades del país. Dependiendo del tipo de proceso, podemos brindar asesoría virtual o asumir la representación jurídica ante las autoridades competentes." },
  { q: "¿Cómo se determinan los honorarios de Guerrero Abogados?", a: "Los honorarios profesionales se establecen teniendo en cuenta la naturaleza del caso, su complejidad, el tiempo estimado de trabajo y las actuaciones jurídicas que deban adelantarse. Antes de iniciar cualquier proceso, se informa al cliente de manera clara sobre las condiciones y costos del servicio." },
  { q: "¿Cuánto puede tardar un proceso judicial?", a: "La duración de un proceso judicial puede variar dependiendo del tipo de proceso, la autoridad competente y las particularidades del caso. En Guerrero Abogados procuramos actuar con diligencia y mantener informados a nuestros clientes sobre el estado y avance de sus procesos." },
  { q: "¿La información que comparto con el abogado es confidencial?", a: "Sí. Toda la información suministrada por nuestros clientes es tratada con estricta confidencialidad, conforme a los principios éticos de la profesión y a las normas que regulan el ejercicio de la abogacía." },
  { q: "¿Puedo recibir asesoría jurídica de manera virtual?", a: "Sí. En Guerrero Abogados ofrecemos asesoría jurídica tanto presencial como virtual, con el fin de facilitar el acceso a nuestros servicios a clientes que se encuentran en diferentes ciudades o que prefieren una atención remota." },
];

const FaqItem = ({ faq, index }: { faq: typeof faqs[0]; index: number }) => {
  const [open, setOpen] = useState(false);

  return (
    <ScrollReveal delay={index * 0.08} direction={index % 2 === 0 ? "left" : "right"} distance={50}>
      <div onClick={() => setOpen(!open)} className="glass-card cursor-pointer group">
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold-mid) / 0.4), transparent)", transformOrigin: "center" }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: open ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />
        <div className="p-5 md:p-6">
          <div className="flex items-start gap-4">
            <motion.span
              className="text-primary/30 font-display text-2xl font-bold shrink-0 leading-none mt-1"
              animate={{ color: open ? "hsl(var(--primary))" : "hsl(var(--primary) / 0.3)", scale: open ? 1.1 : 1 }}
              transition={{ duration: 0.3 }}
            >
              {String(index + 1).padStart(2, "0")}
            </motion.span>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-base md:text-lg font-medium text-foreground group-hover:text-primary transition-colors duration-300 leading-snug">
                  {faq.q}
                </h3>
                <motion.div
                  animate={{ rotate: open ? 180 : 0 }}
                  transition={{ duration: 0.4, type: "spring", stiffness: 200 }}
                  className="shrink-0 mt-0.5"
                >
                  <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </motion.div>
              </div>
              <motion.div
                initial={false}
                animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0, marginTop: open ? 12 : 0 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: open ? 1 : 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="gold-line-left w-12 mb-3 origin-left"
                />
                <motion.p
                  animate={{ filter: open ? "blur(0px)" : "blur(6px)" }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="text-muted-foreground leading-relaxed font-body text-sm md:text-base"
                >
                  {faq.a}
                </motion.p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
};

const FaqSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" className="section-padding relative">
      <div className="glow-orb w-[350px] h-[350px] top-1/3 -left-20 animate-pulse-glow" />
      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10, letterSpacing: "0em" }}
            animate={inView ? { opacity: 1, y: 0, letterSpacing: "0.3em" } : {}}
            transition={{ duration: 0.8 }}
            className="text-xs font-body uppercase text-primary/60 mb-4 block"
          >
            Resolvemos sus dudas
          </motion.span>
          <TextReveal
            text="Preguntas Frecuentes"
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold gold-text mb-4"
            delay={0.2}
          />
          <AnimatedGoldLine className="w-32 mx-auto mt-6" />
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FaqItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
