import { Mic, Brain, Wine, Flower2 } from "lucide-react";
import { SectionReveal } from "@/components/shared/SectionReveal";

const ITEMS = [
  { icon: Mic, label: "Palestras", desc: "Conteúdo que inspira e transforma" },
  { icon: Brain, label: "Mentorias", desc: "Sessões com especialistas" },
  { icon: Wine, label: "Happy Hours", desc: "Networking que gera negócios" },
  { icon: Flower2, label: "Yoga & Meditação", desc: "Equilíbrio no dia a dia" },
];

export function Ecossistema() {
  return (
    <section id="ecossistema" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(107,76,154,0.1)_0%,transparent_60%)]" />

      <div className="container relative z-10 text-center">
        <SectionReveal>
          <h2 className="text-3xl md:text-4xl font-light text-white">
            Mais que coworking. <strong className="font-bold text-uni-purple">Ecossistema.</strong>
          </h2>
          <p className="mt-3 text-gray-400 max-w-lg mx-auto">
            Compartilhar é multiplicar. Possibilidades, conexões e resultados.
          </p>
        </SectionReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">
          {ITEMS.map((item, i) => (
            <SectionReveal key={item.label} delay={i * 0.1}>
              <div className="group rounded-xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] p-6 hover:border-uni-purple/30 hover:bg-uni-purple/5 transition-all duration-300">
                <item.icon size={32} className="mx-auto text-uni-purple group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                <h3 className="mt-4 text-sm font-semibold text-white">{item.label}</h3>
                <p className="mt-1 text-xs text-gray-500">{item.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.4}>
          <p className="mt-14 text-gray-500 text-sm max-w-xl mx-auto leading-relaxed italic">
            "De sessões de mentoria a aulas de yoga e meditação. De workshops a happy hours.
            De palestras de inspiração a auditório para os seus eventos."
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
