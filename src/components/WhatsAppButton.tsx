import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WhatsAppButton = () => (
  <motion.a
    href="#"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 2, duration: 0.5, type: "spring" }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-green-500/20"
    style={{
      background: "linear-gradient(135deg, #25d366, #128c7e)",
    }}
    title="Escríbenos por WhatsApp"
  >
    <MessageCircle className="w-6 h-6 text-foreground" style={{ color: "white" }} />
    {/* Pulse ring */}
    <span className="absolute inset-0 rounded-full border-2 border-green-400/40 animate-ping" />
  </motion.a>
);

export default WhatsAppButton;
