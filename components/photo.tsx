import { photos, type PhotoKey } from "@/content/site/photos";

type Props = {
  name: PhotoKey;
  sizes: string;
  className?: string;
  focus?: string;
  /** Leave the description out when the text beside the photo already names it */
  alt?: string;
  /** For photos at the top of a page */
  eager?: boolean;
};

const set = (name: PhotoKey, type: "avif" | "webp") =>
  photos[name].widths.map((w) => `/img/${name}-${w}.${type} ${w}w`).join(", ");

export function Photo({ name, sizes, className, focus, alt, eager }: Props) {
  const p = photos[name];
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={set(name, "avif")} sizes={sizes} />
      <img
        src={`/img/${name}-${p.widths[1]}.webp`}
        srcSet={set(name, "webp")}
        sizes={sizes}
        alt={alt ?? p.alt}
        width={p.width}
        height={p.height}
        loading={eager ? undefined : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        className={className}
        style={focus ? { objectPosition: focus } : undefined}
      />
    </picture>
  );
}

/** The first slide loads before everything else. Tablets show the whole row of people, phones and laptops a closer crop. */
export function HeroPhoto() {
  const row = "(min-width: 640px) and (max-width: 959px)";
  const sizes = "(min-width: 960px) 62vw, 88vw";
  return (
    <picture className="contents">
      <source media={row} type="image/avif" srcSet={set("team", "avif")} sizes="115vw" />
      <source media={row} type="image/webp" srcSet={set("team", "webp")} sizes="115vw" />
      <source type="image/avif" srcSet={set("team-close", "avif")} sizes={sizes} />
      <img
        src="/img/team-close-860.webp"
        srcSet={set("team-close", "webp")}
        sizes={sizes}
        alt={photos["team-close"].alt}
        width={photos["team-close"].width}
        height={photos["team-close"].height}
        fetchPriority="high"
      />
    </picture>
  );
}

/** A cut-out portrait with a clear background */
export function Portrait({ file, name }: { file: string; name: string }) {
  const at = (type: string) => [300, 420, 600].map((w) => `/img/officer-${file}-${w}.${type} ${w}w`).join(", ");
  const sizes = "(min-width: 640px) 290px, 50vw";
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={at("avif")} sizes={sizes} />
      <img
        src={`/img/officer-${file}-300.webp`}
        srcSet={at("webp")}
        sizes={sizes}
        alt={`Portrait of ${name}`}
        width={600}
        height={800}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
}
