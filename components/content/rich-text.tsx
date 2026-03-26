export function RichText({ children }: { children: React.ReactNode }) {
  return (
    <div className="content-flow text-base leading-7 text-muted [&_a]:font-semibold [&_a]:text-brand [&_a:hover]:text-ink [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-ink [&_h3]:font-serif [&_h3]:text-xl [&_h3]:text-ink [&_li]:leading-7 [&_ol]:pl-5 [&_ol]:list-decimal [&_ul]:pl-5 [&_ul]:list-disc">
      {children}
    </div>
  );
}
