import logo from "@/assets/logo.svg";

const Footer = () => (
  <footer className="relative border-t border-border/30 py-12 px-6">
    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-3">
        <img src={logo} alt="Guerrero Abogados" className="h-8" style={{ filter: "brightness(1.3)" }} />
      </div>
      <p className="text-sm text-muted-foreground font-body text-center">
        © {new Date().getFullYear()} Guerrero Abogados. Todos los derechos reservados.
      </p>
      <div className="flex items-center gap-6">
        <a href="#equipo" className="text-xs text-muted-foreground hover:text-primary transition-colors font-body">Equipo</a>
        <a href="#faq" className="text-xs text-muted-foreground hover:text-primary transition-colors font-body">FAQ</a>
        <a href="#contacto" className="text-xs text-muted-foreground hover:text-primary transition-colors font-body">Contacto</a>
      </div>
    </div>
  </footer>
);

export default Footer;
