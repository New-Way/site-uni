import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { whatsappMessages } from "@/config/whatsapp";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/auditorio-1.jpg" alt="" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-uni-dark via-uni-dark/80 to-uni-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_bottom,rgba(107,76,154,0.2)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-3xl">
        <motion.img
          src="/images/logo-white.png"
          alt="Uni Connect"
          className="h-16 md:h-20 mx-auto mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.165, 0.85, 0.45, 1] }}
        />

        <motion.h1
          className="text-3xl md:text-5xl lg:text-6xl font-extralight text-white leading-tight"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Sabe onde está a sua próxima grande{" "}
          <span className="font-semibold text-uni-purple">oportunidade</span>?
        </motion.h1>

        <motion.p
          className="mt-6 text-lg md:text-xl text-gray-400 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Em pessoas, lugares e conteúdos que você ainda não conhece.
        </motion.p>

        <motion.p
          className="mt-4 text-base text-gray-500 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Muito mais que um coworking em Bauru. Muito além de um espaço de trabalho.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10"
        >
          <WhatsAppButton message={whatsappMessages.visita} className="text-lg px-8 py-4">
            Agende sua visita
          </WhatsAppButton>
        </motion.div>
      </div>

      <motion.a
        href="#espacos"
        className="absolute bottom-8 flex flex-col items-center gap-2 text-gray-500 hover:text-gray-300 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <span className="text-[10px] tracking-[3px] uppercase">Conheça nossos espaços</span>
        <ChevronDown size={20} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
