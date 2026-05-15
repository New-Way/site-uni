import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  images: string[];
  alt: string;
  className?: string;
}

export function ImageSlider({ images, alt, className }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (images.length === 1) {
    return <img src={images[0]} alt={alt} className={cn("w-full h-full object-cover", className)} loading="lazy" />;
  }

  return (
    <div className={cn("relative group overflow-hidden", className)}>
      <div ref={emblaRef} className="overflow-hidden h-full">
        <div className="flex h-full">
          {images.map((src, i) => (
            <div key={src} className="flex-[0_0_100%] min-w-0 h-full">
              <img src={src} alt={`${alt} ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-uni-purple/80 transition-all" aria-label="Anterior">
        <ChevronLeft size={20} />
      </button>
      <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-uni-purple/80 transition-all" aria-label="Próximo">
        <ChevronRight size={20} />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1.5">
        {images.map((_, i) => (
          <button key={i} onClick={() => emblaApi?.scrollTo(i)} className={cn("w-2 h-2 rounded-full transition-all", i === selected ? "bg-white scale-125" : "bg-white/40 hover:bg-white/60")} aria-label={`Foto ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}
