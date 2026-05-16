import { SectionReveal } from "@/components/shared/SectionReveal";

export function NossoUniverso() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(107,76,154,0.08)_0%,transparent_60%)]" />
      <div className="container relative z-10 text-center max-w-3xl mx-auto">
        <SectionReveal>
          <p className="text-uni-purple text-sm tracking-[3px] font-semibold uppercase mb-6">Nosso UNIverso</p>
          <h2 className="text-3xl md:text-4xl font-light text-white leading-snug">
            O quanto impacta receber seu cliente num ambiente <strong className="font-bold text-uni-purple">inovador</strong>?
          </h2>
          <p className="mt-6 text-gray-400 leading-relaxed text-lg">
            Cada detalhe da Uni foi pensado para elevar a sua presença — e a percepção de quem chega.
          </p>
          <p className="mt-3 text-gray-500 leading-relaxed">
            Porque o ambiente faz parte da experiência.<br />
            E aqui, a experiência começa antes mesmo de você abrir a porta.
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
