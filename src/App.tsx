import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Auditorio } from "@/components/sections/Auditorio";
import { SalaPrivativa } from "@/components/sections/SalaPrivativa";
import { SalasReuniao } from "@/components/sections/SalasReuniao";
import { CoworkingExtras } from "@/components/sections/CoworkingExtras";
import { Ecossistema } from "@/components/sections/Ecossistema";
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
        <Auditorio />
        <SalaPrivativa />
        <SalasReuniao />
        <CoworkingExtras />
        <Ecossistema />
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
