import { MapPin, Car } from "lucide-react";
import { SectionReveal } from "@/components/shared/SectionReveal";

export function Servicos() {
  return (
    <section className="py-16">
      <div className="container">
        <SectionReveal>
          <h2 className="text-2xl md:text-3xl font-light text-white">
            Serviços <strong className="font-bold text-uni-purple">adicionais</strong>
          </h2>
        </SectionReveal>
        <div className="grid md:grid-cols-2 gap-5 mt-8">
          <SectionReveal delay={0.1}>
            <div className="rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-6">
              <div className="flex items-center gap-3 mb-2">
                <MapPin size={20} className="text-uni-purple" strokeWidth={1.5} />
                <h3 className="text-white font-semibold">Endereço Fiscal/Comercial</h3>
              </div>
              <p className="text-gray-500 text-sm">Endereço oficial para fins fiscais e legais da sua empresa</p>
              <p className="mt-3 text-uni-purple text-sm">
                A partir de <strong className="text-white text-base">R$ 150/mês</strong>
              </p>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <div className="rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-6">
              <div className="flex items-center gap-3 mb-2">
                <Car size={20} className="text-uni-purple" strokeWidth={1.5} />
                <h3 className="text-white font-semibold">Vaga Exclusiva</h3>
              </div>
              <p className="text-gray-500 text-sm">Estacionamento reservado para clientes mensais</p>
              <p className="mt-3 text-uni-purple text-sm">
                A partir de <strong className="text-white text-base">R$ 250/mês</strong>
              </p>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
