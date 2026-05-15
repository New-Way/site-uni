import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { whatsappUrl } from "@/config/whatsapp";
import { cn } from "@/lib/utils";

interface Props {
  message: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}

export function WhatsAppButton({ message, children, variant = "primary", className }: Props) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 rounded-full font-semibold transition-all duration-300",
        variant === "primary" && "bg-whatsapp text-white px-7 py-3.5 hover:bg-whatsapp/90 hover:shadow-[0_4px_20px_rgba(37,211,102,0.3)]",
        variant === "outline" && "border border-whatsapp/30 text-whatsapp px-6 py-3 hover:bg-whatsapp/10",
        className,
      )}
    >
      <WhatsAppIcon size={18} />
      {children}
    </a>
  );
}
