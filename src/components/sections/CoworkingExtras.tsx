import { useEffect, useState } from "react";
import { SectionReveal } from "@/components/shared/SectionReveal";
import { SpaceModal } from "@/components/shared/SpaceModal";
import { extras, type Space } from "@/config/spaces";

export function CoworkingExtras() {
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === "#espacos") {
        const estacoes = extras.find((s) => s.id === "estacoes");
        if (estacoes) {
          setTimeout(() => setSelectedSpace(estacoes), 600);
        }
      }
    };
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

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
              <button
                onClick={() => setSelectedSpace(space)}
                className="group w-full text-left rounded-xl overflow-hidden bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] hover:border-uni-purple/30 transition-all duration-300"
              >
                <div className="h-[140px] overflow-hidden">
                  <img
                    src={space.images[0]}
                    alt={space.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-white">{space.name}</h3>
                  <p className="text-gray-400 text-xs mt-1">{space.priceLabel}</p>
                </div>
              </button>
            </SectionReveal>
          ))}
        </div>
      </div>

      <SpaceModal space={selectedSpace} open={!!selectedSpace} onClose={() => setSelectedSpace(null)} />
    </section>
  );
}
