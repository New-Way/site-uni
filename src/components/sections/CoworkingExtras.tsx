import { SectionReveal } from "@/components/shared/SectionReveal";
import { extras } from "@/config/spaces";

export function CoworkingExtras() {
  return (
    <section id="espacos" className="py-20 lg:py-28">
      <div className="container">
        <SectionReveal>
          <h2 className="text-3xl md:text-4xl font-light text-white">
            Mais formas de <strong className="font-bold text-uni-purple">estar na Uni</strong>
          </h2>
          <p className="mt-3 text-gray-400 max-w-lg">
            Estações compartilhadas, cabine acústica, sala terapêutica e espaços de descompressão.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {extras.map((space, i) => (
            <SectionReveal key={space.id} delay={i * 0.08}>
              <div className="rounded-xl overflow-hidden bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] hover:border-uni-purple/20 transition-colors">
                <div className="h-[140px] overflow-hidden">
                  <img src={space.image} alt={space.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-white">{space.name}</h3>
                  <p className="text-gray-400 text-xs mt-1">{space.priceLabel}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
