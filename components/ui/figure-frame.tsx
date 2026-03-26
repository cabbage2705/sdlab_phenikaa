import Image from "next/image";

type FigureFrameProps = {
  src?: string;
  alt: string;
  caption?: string;
  className?: string;
  ratio?: string;
  priority?: boolean;
};

export function FigureFrame({
  src,
  alt,
  caption,
  className = "",
  ratio = "aspect-[4/3]",
  priority = false,
}: FigureFrameProps) {
  return (
    <figure className={`overflow-hidden border border-border bg-surface ${className}`}>
      <div className={`relative ${ratio} bg-panel`}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-panel px-6 text-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Sample visual
              </p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
                Add an image in the CMS or use a file from /public/uploads to replace this
                placeholder block.
              </p>
            </div>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="border-t border-border px-4 py-3 text-sm leading-6 text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
