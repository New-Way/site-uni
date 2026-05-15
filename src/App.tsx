import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Auditorio } from "@/components/sections/Auditorio";
import { SalaPrivativa } from "@/components/sections/SalaPrivativa";
import { SalasReuniao } from "@/components/sections/SalasReuniao";
import { CoworkingExtras } from "@/components/sections/CoworkingExtras";
import { Ecossistema } from "@/components/sections/Ecossistema";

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
      </main>
    </div>
  );
};

export default App;
