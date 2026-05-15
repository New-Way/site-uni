import { SectionReveal } from "@/components/shared/SectionReveal";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { whatsappMessages } from "@/config/whatsapp";

export function Localizacao() {
  const mapsUrl = import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || "";

  return (
    <section id="localizacao" className="py-0">
      <div className="grid lg:grid-cols-2 min-h-[400px]">
        <div className="bg-[rgba(255,255,255,0.02)] min-h-[300px]">
          {mapsUrl ? (
            <iframe src={mapsUrl} className="w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Localização Uni Connect" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <a href="https://www.google.com/maps/search/?api=1&query=Av+Affonso+Jose+Aiello+6-80+Bauru" target="_blank" rel="noopener noreferrer" className="text-uni-purple hover:underline text-sm">
                📍 Ver no Google Maps
              </a>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center px-8 lg:px-12 py-12">
          <SectionReveal>
            <h2 className="text-2xl md:text-3xl font-light text-white">
              Encontre seu lugar em <strong className="text-uni-purple font-bold">Bauru</strong>
            </h2>
            <p className="mt-4 text-uni-purple font-medium text-lg">Av. Affonso José Aiello, nº 6-80</p>
            <p className="mt-3 text-gray-400 leading-relaxed">Fácil acesso, instalações modernas e estacionamento de apoio.</p>
            <p className="mt-2 text-gray-500 text-sm">Horário: Seg–Sex, 8h às 18h</p>
            <div className="mt-8">
              <WhatsAppButton message={whatsappMessages.visita}>Como chegar</WhatsAppButton>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
