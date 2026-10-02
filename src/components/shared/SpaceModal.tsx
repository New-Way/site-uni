import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ImageSlider } from "@/components/shared/ImageSlider";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import type { Space } from "@/config/spaces";

interface Props {
  space: Space | null;
  open: boolean;
  onClose: () => void;
}

export function SpaceModal({ space, open, onClose }: Props) {
  if (!space) return null;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-2xl bg-[#111] border-uni-border text-white p-0 overflow-hidden">
        <ImageSlider images={space.images} alt={space.name} className="h-[280px]" />
        <div className="px-6 pb-6 pt-4">
          <DialogHeader>
            <DialogTitle className="text-xl font-light">
              {space.name}
              <span className="ml-2 text-sm text-uni-purple font-semibold">{space.capacity}</span>
            </DialogTitle>
          </DialogHeader>
          <p className="mt-2 text-gray-400 text-sm leading-relaxed">{space.description}</p>
          <ul className="mt-4 space-y-2">
            {space.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                <span className="text-uni-purple text-[10px] mt-1">✦</span>
                {f}
              </li>
            ))}
          </ul>
          {space.prices && (
            <div className="mt-5 grid grid-cols-3 gap-3">
              {space.prices.map((p) => (
                <div key={p.label} className="bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-3 py-2 text-center">
                  <p className="text-gray-400 text-xs">{p.label}</p>
                  <strong className="text-white">{p.value}</strong>
                </div>
              ))}
            </div>
          )}
          <div className="mt-6 flex items-center justify-between">
            <div className="bg-uni-purple/10 border border-uni-purple/20 rounded-lg px-4 py-2">
              <strong className="text-white">{space.priceLabel}</strong>
            </div>
            <WhatsAppButton message={space.whatsappMessage}>Reservar</WhatsAppButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
