import type { Img } from "@/lib/media";

/** Image with a warm placeholder when the file is not added yet. */
export default function Pic({
  i,
  eager,
  full,
  className,
}: {
  i: Img | null;
  eager?: boolean;
  full?: boolean;
  className?: string;
}) {
  if (!i)
    return <div className={"ph-img " + (className ?? "")} aria-hidden="true" />;
  return (
    <img
      className={className}
      src={full ? i.src : i.thumb}
      srcSet={`${i.thumb} 760w, ${i.src} ${i.w}w`}
      sizes={full ? "100vw" : "(max-width: 860px) 100vw, 50vw"}
      width={i.w}
      height={i.h}
      alt={i.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
