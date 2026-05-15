import { motion } from "framer-motion";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { whatsappMessages } from "@/config/whatsapp";

export function CTAFinal() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(107,76,154,0.15)_0%,transparent_60%)]" />
      <div className="container relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-extralight text-white leading-tight"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Sabe onde está a sua próxima<br />
          grande <strong className="font-bold text-uni-purple">oportunidade</strong>?
        </motion.h2>
        <motion.p
          className="mt-4 text-gray-400 text-lg"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Em pessoas, lugares e conteúdos que você ainda não conhece.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10"
        >
          <WhatsAppButton message={whatsappMessages.visita} className="text-lg px-10 py-4">
            Agende sua visita
          </WhatsAppButton>
        </motion.div>
        <p className="mt-12 text-gray-600 text-sm">
          Uni Connect — Tudo encontra lugar quando você está no seu.
        </p>
      </div>
    </section>
  );
}
