import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { NossoUniverso } from "@/components/sections/NossoUniverso";
import { Auditorio } from "@/components/sections/Auditorio";
import { SalaPrivativa } from "@/components/sections/SalaPrivativa";
import { UniLife } from "@/components/sections/UniLife";
import { SalasReuniao } from "@/components/sections/SalasReuniao";
import { ExperienciasUni } from "@/components/sections/ExperienciasUni";
import { Servicos } from "@/components/sections/Servicos";
import { Localizacao } from "@/components/sections/Localizacao";
import { CTAFinal } from "@/components/sections/CTAFinal";
import { WhatsAppSticky } from "@/components/shared/WhatsAppSticky";

const App = () => {
  return (
    <div className="min-h-screen bg-uni-dark">
      <Navbar />
      <main>
        <Hero />
        <NossoUniverso />
        <Auditorio />
        <SalaPrivativa />
        <UniLife />
        <SalasReuniao />
        <ExperienciasUni />
        <Servicos />
        <Localizacao />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppSticky />
    </div>
  );
};

export default App;
