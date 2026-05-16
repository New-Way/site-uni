import { motion } from "framer-motion";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { whatsappMessages } from "@/config/whatsapp";

export function CTAFinal() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(107,76,154,0.15)_0%,transparent_60%)]" />
      <div className="container relative z-10">
        <motion.p
          className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          De sessões de mentoria a aulas de yoga e meditação. De workshops a happy hours. De palestras de inspiração a auditório para os seus eventos. De salas de reunião a espaços de descompressão.
        </motion.p>
        <motion.p
          className="mt-3 text-gray-300 font-medium text-base"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Tudo num só lugar — tudo na Uni.
        </motion.p>
        <motion.h2
          className="mt-8 text-3xl md:text-4xl lg:text-5xl font-extralight text-white leading-tight"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          Tudo encontra lugar quando você está no{" "}
          <strong className="font-bold text-uni-purple">seu</strong>.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10"
        >
          <WhatsAppButton message={whatsappMessages.visita} className="text-lg px-10 py-4">
            Seja Uni
          </WhatsAppButton>
        </motion.div>
        <p className="mt-12 text-gray-600 text-sm">
          Uni Connect — Bauru, SP.
        </p>
      </div>
    </section>
  );
}
