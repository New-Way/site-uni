import { MapPin, Car, ExternalLink } from "lucide-react";
import { SectionReveal } from "@/components/shared/SectionReveal";

const PARKING_MAPS_URL = "https://www.google.com/maps/place/22%C2%B021'36.0%22S+49%C2%B003'12.0%22W/@-22.3596273,-49.0531269,102m/data=!3m1!1e3!4m4!3m3!8m2!3d-22.359991!4d-49.053332";
const PARKING_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d466!2d-49.053332!3d-22.359991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjLCsDIxJzM2LjAiUyA0OcKwMDMnMTIuMCJX!5e1!3m2!1spt-BR!2sbr";

export function Servicos() {
  return (
    <section className="py-16">
      <div className="container">
        <SectionReveal>
          <h2 className="text-2xl md:text-3xl font-light text-white">
            Serviços <strong className="font-bold text-uni-purple">adicionais</strong>
          </h2>
        </SectionReveal>
        <div className="grid md:grid-cols-3 gap-5 mt-8">
          <SectionReveal delay={0.1}>
            <div className="rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-6 h-full">
              <div className="flex items-center gap-3 mb-2">
                <MapPin size={20} className="text-uni-purple" strokeWidth={1.5} />
                <h3 className="text-white font-semibold">Endereço Fiscal/Comercial</h3>
              </div>
              <p className="text-gray-500 text-sm">Endereço oficial para fins fiscais e legais da sua empresa. Consulte condições.</p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <div className="rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-6 h-full">
              <div className="flex items-center gap-3 mb-2">
                <Car size={20} className="text-uni-purple" strokeWidth={1.5} />
                <h3 className="text-white font-semibold">Estacionamento</h3>
              </div>
              <p className="text-gray-500 text-sm">Estacionamento de apoio disponível para clientes e visitantes da Uni Connect. Vaga Select (estacionamento exclusivo) a partir de R$ 300/mês.</p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.3}>
            <a
              href={PARKING_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl overflow-hidden border border-[rgba(255,255,255,0.05)] hover:border-uni-purple/30 transition-colors h-full"
            >
              <iframe
                src={PARKING_EMBED_URL}
                className="w-full h-[120px] border-0 pointer-events-none"
                loading="lazy"
                title="Estacionamento Uni Connect"
              />
              <div className="bg-[rgba(255,255,255,0.02)] px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-white text-sm font-semibold">Ver estacionamento</p>
                  <p className="text-gray-500 text-xs">Abrir no Google Maps</p>
                </div>
                <ExternalLink size={16} className="text-uni-purple" />
              </div>
            </a>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
