import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl, whatsappMessages } from "@/config/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.04)] py-10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img src="/images/logo-white.png" alt="Uni" className="h-6 opacity-50" />
          <span className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Uni Connect. Todos os direitos reservados.
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-xs">Av. Affonso José Aiello, 6-80 — Bauru/SP</span>
          <a href={whatsappUrl(whatsappMessages.geral)} target="_blank" rel="noopener noreferrer" className="text-whatsapp hover:text-whatsapp/80 transition-colors" aria-label="WhatsApp">
            <WhatsAppIcon size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
