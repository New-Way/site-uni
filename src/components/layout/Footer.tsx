import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl, whatsappMessages } from "@/config/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.04)] py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Col 1: Logo + Razão Social + CNPJ */}
          <div className="flex flex-col gap-3">
            <img src="/images/logo-white.png" alt="Uni" className="h-6 opacity-50 w-fit" />
            <p className="text-gray-600 text-xs leading-relaxed">
              Uni Ecossistema de Impacto e Transformação LTDA
            </p>
            <p className="text-gray-600 text-xs">
              CNPJ: 51.712.497/0001-01
            </p>
          </div>

          {/* Col 2: Endereço + Telefone + Email */}
          <div className="flex flex-col gap-2">
            <p className="text-gray-600 text-xs leading-relaxed">
              Av. Affonso José Aiello, 694<br />
              Vila Aviação — Bauru/SP<br />
              CEP 17018-520
            </p>
            <a
              href="tel:+5514981505034"
              className="text-gray-600 text-xs hover:text-gray-400 transition-colors"
            >
              (14) 98150-5034
            </a>
            <a
              href="mailto:contato@sejauni.com.br"
              className="text-gray-600 text-xs hover:text-gray-400 transition-colors"
            >
              contato@sejauni.com.br
            </a>
          </div>

          {/* Col 3: Links + WhatsApp */}
          <div className="flex flex-col gap-2">
            <a
              href="#privacidade"
              className="text-gray-600 text-xs hover:text-gray-400 transition-colors"
            >
              Política de Privacidade
            </a>
            <a
              href="#termos"
              className="text-gray-600 text-xs hover:text-gray-400 transition-colors"
            >
              Termos de Uso
            </a>
            <div className="mt-2">
              <a
                href={whatsappUrl(whatsappMessages.geral)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-whatsapp hover:text-whatsapp/80 transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[rgba(255,255,255,0.04)] pt-6">
          <span className="text-gray-600 text-xs">
            © {new Date().getFullYear()} Uni Connect. Todos os direitos reservados.
          </span>
        </div>
      </div>
    </footer>
  );
}
