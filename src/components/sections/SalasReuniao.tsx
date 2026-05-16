import { useState } from "react";
import { SectionReveal } from "@/components/shared/SectionReveal";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { SpaceModal } from "@/components/shared/SpaceModal";
import { salasReuniao, type Space } from "@/config/spaces";
import { whatsappMessages } from "@/config/whatsapp";
import { cn } from "@/lib/utils";

export function SalasReuniao() {
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);

  return (
    <section id="reunioes" className="py-16 lg:py-20">
      <div className="container">
        <SectionReveal>
          <h2 className="text-3xl md:text-4xl font-light text-white">
            Onde boas ideias viram <strong className="font-bold text-uni-purple">decisões</strong>.
          </h2>
          <p className="mt-3 text-gray-400 max-w-lg">
            Ambientes privativos, bem equipados e prontos para receber do café com cliente à reunião de diretoria. Sem distrações. Com toda a estrutura que uma conversa importante merece.
          </p>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-5 mt-12">
          {salasReuniao.map((space, i) => (
            <SectionReveal key={space.id} delay={i * 0.1}>
              <button
                onClick={() => setSelectedSpace(space)}
                className={cn(
                  "group w-full text-left rounded-xl overflow-hidden",
                  "bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]",
                  "hover:border-uni-purple/30 transition-all duration-300",
                )}
              >
                <div className="h-[200px] overflow-hidden">
                  <img
                    src={space.images[0]}
                    alt={space.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-white">{space.name}</h3>
                  <p className="text-uni-purple text-sm mt-1">{space.capacity}</p>
                  <p className="text-gray-400 text-sm mt-2">{space.description}</p>
                  <p className="mt-3 text-sm">
                    <span className="text-gray-500">A partir de </span>
                    <strong className="text-white">{space.priceLabel.replace("A partir de ", "")}</strong>
                  </p>
                </div>
              </button>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.3}>
          <div className="mt-10 text-center">
            <WhatsAppButton message={whatsappMessages.reuniao}>Reservar sala de reunião</WhatsAppButton>
          </div>
        </SectionReveal>
      </div>

      <SpaceModal space={selectedSpace} open={!!selectedSpace} onClose={() => setSelectedSpace(null)} />
    </section>
  );
}
