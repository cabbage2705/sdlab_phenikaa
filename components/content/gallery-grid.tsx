import { FigureFrame } from "@/components/ui/figure-frame";
import { type GalleryItem } from "@/data/gallery";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <FigureFrame
          key={item.title}
          src={item.image}
          alt={item.title}
          caption={`${item.title}. ${item.caption}`}
          ratio="aspect-[4/3]"
        />
      ))}
    </div>
  );
}
