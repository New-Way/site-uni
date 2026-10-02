import { SectionReveal } from "@/components/shared/SectionReveal";
import { ImageSlider } from "@/components/shared/ImageSlider";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { auditorio } from "@/config/spaces";

export function Auditorio() {
  return (
    <section id="auditorio" className="py-0">
      <div className="grid lg:grid-cols-2 min-h-[420px]">
        <div className="relative overflow-hidden">
          <ImageSlider images={auditorio.images} alt={auditorio.name} className="h-[300px] lg:h-full" />
        </div>

        <div className="flex flex-col justify-center px-8 lg:px-12 py-10 lg:py-14">
          <SectionReveal>
            <h2 className="mt-4 text-2xl md:text-3xl font-light text-white leading-snug">
              Para quem tem algo importante a dizer — e quer ser{" "}
              <strong className="font-bold text-uni-purple">lembrado por isso</strong>.
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">Som envolvente, iluminação com LEDs, climatização e estrutura completa para palestras, imersões, cursos e reuniões empresariais.</p>

            <p className="mt-3 text-gray-500 leading-relaxed text-sm">Um espaço feito para transformar conteúdo em experiência. Porque quando o ambiente é à altura da mensagem, o impacto é inevitável.</p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-4 py-3 text-center">
                <p className="text-white font-bold text-lg">36</p>
                <p className="text-gray-400 text-xs">pessoas em mesas</p>
                <p className="text-uni-purple text-[10px] font-semibold mt-1">FORMATO COMPACTO</p>
              </div>
              <div className="bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-4 py-3 text-center">
                <p className="text-white font-bold text-lg">120</p>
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

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-4 py-3">
                <p className="text-uni-purple text-[10px] font-semibold">SEGUNDA A QUINTA</p>
                <p className="mt-2 flex justify-between text-sm"><span className="text-gray-400">4 horas</span><strong className="text-white">R$ 1.600</strong></p>
                <p className="mt-1 flex justify-between text-sm"><span className="text-gray-400">8 horas (diária)</span><strong className="text-white">R$ 2.500</strong></p>
              </div>
              <div className="bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-4 py-3">
                <p className="text-uni-purple text-[10px] font-semibold">SEXTA A DOMINGO</p>
                <p className="mt-2 flex justify-between text-sm"><span className="text-gray-400">4 horas</span><strong className="text-white">R$ 1.900</strong></p>
                <p className="mt-1 flex justify-between text-sm"><span className="text-gray-400">8 horas (diária)</span><strong className="text-white">R$ 3.000</strong></p>
              </div>
            </div>
            <p className="mt-2 text-gray-500 text-xs">Hora extra: R$ 300. Sexta após 17h, sábado e domingo: some R$ 200 à diária.</p>

            <div className="mt-6">
              <WhatsAppButton message={auditorio.whatsappMessage}>Solicitar orçamento</WhatsAppButton>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
