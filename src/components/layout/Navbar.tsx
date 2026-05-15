import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl, whatsappMessages } from "@/config/whatsapp";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Espaços", href: "#espacos" },
  { label: "Auditório", href: "#auditorio" },
  { label: "Sala Privativa", href: "#sala-privativa" },
  { label: "Reuniões", href: "#reunioes" },
  { label: "Ecossistema", href: "#ecossistema" },
  { label: "Localização", href: "#localizacao" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy();
  const isMobile = useMobile();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-uni-dark/95 backdrop-blur-xl border-b border-uni-border" : "bg-transparent",
    )}>
      <div className="container flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-1">
          <img src="/images/logo-white.png" alt="Uni Connect" className="h-8" />
        </a>

        {!isMobile && (
          <div className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className={cn(
                "text-sm transition-colors",
                active === link.href.slice(1) ? "text-uni-purple" : "text-gray-400 hover:text-white",
              )}>
                {link.label}
              </a>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          <a href={whatsappUrl(whatsappMessages.visita)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-whatsapp text-white rounded-full px-5 py-2 text-sm font-semibold hover:bg-whatsapp/90 transition-colors">
            <WhatsAppIcon size={16} />
            <span className={isMobile ? "sr-only" : ""}>Reservar</span>
          </a>

          {isMobile && (
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-white p-2" aria-label="Menu">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>
      </div>

      {isMobile && menuOpen && (
        <div className="bg-uni-dark/98 backdrop-blur-xl border-t border-uni-border px-6 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="block text-gray-300 hover:text-white py-2 text-lg">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
