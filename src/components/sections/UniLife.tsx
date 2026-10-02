import { SectionReveal } from "@/components/shared/SectionReveal";
import { ImageSlider } from "@/components/shared/ImageSlider";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export function UniLife() {
  return (
    <section className="py-0">
      <div className="grid lg:grid-cols-2 min-h-[420px]">
        <div className="relative overflow-hidden">
          <ImageSlider images={["/images/unilife-1.jpg"]} alt="Sala Uni Life" className="h-[300px] lg:h-full" />
        </div>

        <div className="flex flex-col justify-center px-8 lg:px-12 py-10 lg:py-14">
          <SectionReveal>
            <span className="text-[11px] tracking-[3px] text-uni-purple font-bold uppercase">
              Uni Life
            </span>

            <h2 className="mt-4 text-2xl md:text-3xl font-light text-white leading-snug">
              Um pedaço do céu <strong className="font-bold text-uni-purple">dentro da Uni</strong>.
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">
              Uma sala que acolhe com atmosfera única, ambiente cuidadosamente projetado e uma caixa orgônica — ferramenta energética que potencializa atendimentos terapêuticos, consultas presenciais e práticas integrativas.
            </p>

            <p className="mt-3 text-gray-500 leading-relaxed text-sm italic">
              Para profissionais da saúde mental, espiritual e do bem-estar que querem oferecer uma experiência que vai além do convencional.
            </p>

            <ul className="mt-6 space-y-3">
              {["Iluminação dimerizada e céu estrelado", "Caixa orgônica integrada", "Chaise e poltronas confortáveis", "Ambiente climatizado e acolhedor", "Sala de espera para pacientes"].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <span className="text-uni-purple text-[10px] mt-1">✦</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-block bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-5 py-3">
              <span className="text-gray-300 text-sm">A partir de </span>
              <strong className="text-white text-lg">R$ 80</strong>
              <span className="text-gray-400 text-sm"> / hora</span>
            </div>
            <p className="mt-2 text-gray-500 text-xs">Período (4h): R$ 280 · Diária (8h): R$ 550</p>

            <div className="mt-6">
              <WhatsAppButton message="Olá! Gostaria de saber mais sobre a Sala Uni Life.">Conhecer a Uni Life</WhatsAppButton>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
