import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl, whatsappMessages } from "@/config/whatsapp";

export function WhatsAppSticky() {
  return (
    <motion.a
      href={whatsappUrl(whatsappMessages.geral)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-whatsapp text-white flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.3)] hover:scale-110 transition-transform"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      aria-label="Fale conosco no WhatsApp"
    >
      <WhatsAppIcon size={28} />
    </motion.a>
  );
}
