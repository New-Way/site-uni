import { SectionReveal } from "@/components/shared/SectionReveal";
import { ImageSlider } from "@/components/shared/ImageSlider";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { salaPrivativa } from "@/config/spaces";

export function SalaPrivativa() {
  return (
    <section id="sala-privativa" className="py-0">
      <div className="container">
      <div className="grid lg:grid-cols-2 rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.06)]">
        <div className="flex flex-col justify-center px-8 lg:px-12 py-10 lg:py-14 order-2 lg:order-1">
          <SectionReveal>
            <span className="text-[11px] tracking-[3px] text-uni-purple font-bold uppercase">
              {salaPrivativa.name} — {salaPrivativa.capacity}
            </span>

            <h2 className="mt-4 text-2xl md:text-3xl font-light text-white leading-snug">
              Seu escritório dentro de um{" "}
              <strong className="font-bold text-uni-purple">ecossistema que impulsiona</strong>.
            </h2>

            <p className="mt-4 text-gray-400 leading-relaxed">{salaPrivativa.description}</p>

            <ul className="mt-6 space-y-3">
              {salaPrivativa.features.map((f: string) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <span className="text-uni-purple text-[10px] mt-1">✦</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-block bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-5 py-3">
              <span className="text-gray-300 text-sm">Sob consulta — </span>
              <strong className="text-white text-base">plano empresarial</strong>
            </div>

            <div className="mt-6">
              <WhatsAppButton message={salaPrivativa.whatsappMessage}>Falar com consultor</WhatsAppButton>
            </div>
          </SectionReveal>
        </div>

        <div className="relative overflow-hidden order-1 lg:order-2">
          <ImageSlider images={salaPrivativa.images} alt={salaPrivativa.name} className="h-[300px] lg:h-[400px]" />
        </div>
      </div>
      </div>
    </section>
  );
}
