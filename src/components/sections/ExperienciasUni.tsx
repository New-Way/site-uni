import { SectionReveal } from "@/components/shared/SectionReveal";

const EXPERIENCES: { name: string; headline: string; desc: string; image: string; prices?: { label: string; value: string }[] }[] = [
  {
    name: "Estações Compartilhadas",
    headline: "Seu lugar de trabalho, sem o peso de um escritório fixo.",
    desc: "Estações confortáveis, internet de qualidade e um ambiente que inspira. Chegou, se conectou, expandiu. Simples assim — e muito melhor do que em casa.",
    image: "/images/estacao-1.png",
    prices: [
      { label: "Planos mensais", value: "R$ 335 / mês" },
      { label: "Day use", value: "R$ 70 / 4 horas" },
    ],
  },
  {
    name: "Cabine Acústica",
    headline: "Para quando a privacidade é tudo.",
    desc: "Reunião de vídeo, gravação de conteúdo, ligação importante. A cabine acústica garante que você seja ouvido — só por quem deve ouvir.",
    image: "/images/cabine-acustica.jpg",
  },
  {
    name: "Espaço Descompressão",
    headline: "Porque descansar também é trabalhar — em você.",
    desc: "Um lugar para respirar, recarregar e voltar com mais clareza. Produtividade de verdade valoriza e tem espaço para pausas.",
    image: "/images/sala-jogos.jpg",
  },
  {
    name: "Espaço Café",
    headline: "A melhor reunião começa com um bom café.",
    desc: "Um cantinho pensado para conversas leves, conexões espontâneas e aquela pausa que rende bem mais do que parece.",
    image: "/images/connect-lounge.jpg",
  },
  {
    name: "Refeitórios",
    headline: "Refeições sem estresse. Mais energia para o que vem depois.",
    desc: "Um espaço para comer bem, desacelerar e voltar pronto para o resto do dia.",
    image: "/images/connect-lounge-2.jpg",
  },
  {
    name: "Espaço Conexões",
    headline: "A arte de fazer de simples encontros, grandes conexões.",
    desc: "A Uni não é só onde você trabalha — é onde você conhece quem pode mudar o seu jogo. Porque compartilhar é multiplicar.",
    image: "/images/sala-star.jpg",
  },
];

export function ExperienciasUni() {
  return (
    <section id="espacos" className="py-12 lg:py-16">
      <div className="container">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-4">
            <p className="text-uni-purple text-sm tracking-[3px] font-semibold uppercase mb-6">Viva experiências UNI</p>
            <h2 className="text-3xl md:text-4xl font-light text-white leading-snug">
              A Uni é um lugar de encontros. De <strong className="font-bold text-uni-purple">conexões</strong>.
            </h2>
            <p className="mt-4 text-gray-400">
              Daquilo que te faz único — com todas as suas possibilidades de ser e pertencer.
            </p>
            <p className="mt-2 text-gray-500 text-sm">
              A Uni acredita em trabalho com espaço. Para crescer, para evoluir, para fazer mais — e para fazer melhor.
            </p>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {EXPERIENCES.map((exp, i) => (
            <SectionReveal key={exp.name} delay={i * 0.08}>
              <div className="group rounded-xl overflow-hidden bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] hover:border-uni-purple/30 transition-all duration-300 h-full flex flex-col">
                <div className="h-[180px] overflow-hidden flex-shrink-0">
                  <img
                    src={exp.image}
                    alt={exp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-uni-purple text-xs font-semibold uppercase tracking-wider">{exp.name}</p>
                  <h3 className="text-white font-medium mt-2 leading-snug">{exp.headline}</h3>
                  <p className="text-gray-500 text-sm mt-2 leading-relaxed flex-1">{exp.desc}</p>
                  {exp.prices && (
                    <ul className="mt-3 space-y-1">
                      {exp.prices.map((p) => (
                        <li key={p.label} className="text-sm">
                          <span className="text-gray-500">{p.label} a partir de </span>
                          <strong className="text-white">{p.value}</strong>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
