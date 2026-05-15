import { SectionReveal } from "@/components/shared/SectionReveal";
import { ImageSlider } from "@/components/shared/ImageSlider";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { auditorio } from "@/config/spaces";

export function Auditorio() {
  return (
    <section id="auditorio" className="py-0">
      <div className="container">
      <div className="grid lg:grid-cols-2 rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.06)]">
        <div className="relative overflow-hidden">
          <ImageSlider images={auditorio.images} alt={auditorio.name} className="h-[300px] lg:h-[400px]" />
        </div>

        <div className="flex flex-col justify-center px-8 lg:px-12 py-10 lg:py-14">
          <SectionReveal>
            <span className="text-[11px] tracking-[3px] text-uni-purple font-bold uppercase">
              Auditório
            </span>

            <h2 className="mt-4 text-2xl md:text-3xl font-light text-white leading-snug">
              Onde grandes ideias ganham{" "}
              <strong className="font-bold text-uni-purple">palco, voz e conexão</strong>.
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">{auditorio.description}</p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-4 py-3 text-center">
                <p className="text-white font-bold text-lg">36</p>
                <p className="text-gray-400 text-xs">pessoas em mesas</p>
                <p className="text-uni-purple text-[10px] font-semibold mt-1">FORMATO COMPACTO</p>
              </div>
              <div className="bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-4 py-3 text-center">
                <p className="text-white font-bold text-lg">130</p>
                <p className="text-gray-400 text-xs">cadeiras</p>
                <p className="text-uni-purple text-[10px] font-semibold mt-1">FORMATO FULL</p>
              </div>
            </div>
            <p className="mt-2 text-gray-500 text-xs italic">Consulte-nos para volumes maiores e formatos personalizados.</p>

            <ul className="mt-6 space-y-3">
              {auditorio.features.map((f: string) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <span className="text-uni-purple text-[10px] mt-1">✦</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-block bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-5 py-3">
              <span className="text-gray-300 text-sm">A partir de </span>
              <strong className="text-white text-lg">R$ 1.500</strong>
              <span className="text-gray-400 text-sm"> / meio período</span>
            </div>

            <div className="mt-6">
              <WhatsAppButton message={auditorio.whatsappMessage}>Solicitar orçamento</WhatsAppButton>
            </div>
          </SectionReveal>
        </div>
      </div>
      </div>
    </section>
  );
}
