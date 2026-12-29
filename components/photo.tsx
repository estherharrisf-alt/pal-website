import { photos, type PhotoKey } from "@/content/site/photos";

type Props = {
  name: PhotoKey;
  sizes: string;
  className?: string;
  focus?: string;
  /** Leave the description out when the text beside the photo already names it */
  alt?: string;
};

const set = (name: PhotoKey, type: "avif" | "webp") =>
  photos[name].widths.map((w) => `/img/${name}-${w}.${type} ${w}w`).join(", ");

export function Photo({ name, sizes, className, focus, alt }: Props) {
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
        loading="lazy"
        decoding="async"
        className={className}
        style={focus ? { objectPosition: focus } : undefined}
      />
    </picture>
  );
}

/** The hero loads first, and phones get their own closer crop. */
export function HeroPhoto() {
  const phone = "(max-width: 639px)";
  return (
    <picture className="contents">
      <source media={phone} type="image/avif" srcSet={set("team-phone", "avif")} sizes="100vw" />
      <source media={phone} type="image/webp" srcSet={set("team-phone", "webp")} sizes="100vw" />
      <source type="image/avif" srcSet={set("team", "avif")} sizes="100vw" />
      <img
        src="/img/team-1080.webp"
        srcSet={set("team", "webp")}
        sizes="100vw"
        alt={photos.team.alt}
        width={2048}
        height={876}
        fetchPriority="high"
        className="enter-photo block aspect-[800/876] w-full object-cover object-bottom sm:aspect-[2048/876] sm:max-h-[50rem]"
      />
    </picture>
  );
}
