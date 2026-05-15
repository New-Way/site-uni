import { MapPin } from "lucide-react";
import { SectionReveal } from "@/components/shared/SectionReveal";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { whatsappMessages } from "@/config/whatsapp";

const MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.6!2d-49.0607!3d-22.3285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94bf67433cc494a9%3A0xc112d3d46c392721!2sUni%20-%20Muito%20mais%20que%20um%20coworking!5e0!3m2!1spt-BR!2sbr";
const MAPS_DIRECTIONS_URL = "https://www.google.com/maps?rlz=1C5AJCO_enBR1194BR1196&gs_lcrp=EgZjaHJvbWUqBggAEEUYOzIGCAAQRRg7MhEIARAuGAoYCxivARjHARiABDIGCAIQRRg5MgsIAxAAGAoYCxiABDILCAQQABgKGAsYgAQyBwgFEAAY7wUyBwgGEAAY7wUyBwgHEAAY7wUyBwgIEAAY7wXSAQg1MTU2ajBqN6gCALACAA&um=1&ie=UTF-8&fb=1&gl=br&sa=X&geocode=KamUxEM8Z7-UMSctOWzUYxLB&daddr=Av.+Affonso+Jos%C3%A9+Aiello,+694+-+Vila+Avia%C3%A7%C3%A3o,+Bauru+-+SP,+17018-520";

export function Localizacao() {
  return (
    <section id="localizacao" className="py-0">
      <div className="grid lg:grid-cols-2 min-h-[400px]">
        <div className="bg-[rgba(255,255,255,0.02)] min-h-[300px]">
          <iframe
            src={MAPS_EMBED_URL}
            className="w-full h-full border-0 min-h-[300px] lg:min-h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização Uni Connect"
            allowFullScreen
          />
        </div>

        <div className="flex flex-col justify-center px-8 lg:px-12 py-12">
          <SectionReveal>
            <h2 className="text-2xl md:text-3xl font-light text-white">
              Encontre seu lugar em <strong className="text-uni-purple font-bold">Bauru</strong>
            </h2>
            <p className="mt-4 text-uni-purple font-medium text-lg">Av. Affonso José Aiello, nº 694 — Vila Aviação</p>
            <p className="mt-1 text-gray-500 text-sm">Bauru — SP, 17018-520</p>
            <p className="mt-3 text-gray-400 leading-relaxed">Fácil acesso, instalações modernas e estacionamento de apoio.</p>
            <p className="mt-2 text-gray-500 text-sm">Horário: Seg–Sex, 8h às 18h</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-uni-purple/30 text-uni-purple px-6 py-3 font-semibold hover:bg-uni-purple/10 transition-colors"
              >
                <MapPin size={18} />
                Como chegar
              </a>
              <WhatsAppButton message={whatsappMessages.visita}>Agendar visita</WhatsAppButton>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
