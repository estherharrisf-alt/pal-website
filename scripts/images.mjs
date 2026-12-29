// Turns the original photos and logo into small AVIF and WebP files.
// Run once when photos change: node scripts/images.mjs <folder with logo/ and photos/>
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const src = process.argv[2];
if (!src) throw new Error("Give the assets folder as the first argument");
await mkdir("public/img", { recursive: true });

const jobs = [];
const photo = (file, name, widths, crop, quality = 50) => {
  for (const w of widths) {
    const base = () => {
      const i = sharp(`${src}/photos/${file}`).rotate();
      return (crop ? i.extract(crop) : i).resize({ width: w, withoutEnlargement: true });
    };
    jobs.push(base().avif({ quality, effort: 6 }).toFile(`public/img/${name}-${w}.avif`));
    jobs.push(base().webp({ quality: 72, effort: 6 }).toFile(`public/img/${name}-${w}.webp`));
  }
};

photo("team.jpg", "team", [640, 1080, 1600, 2048]);
// Phones get their own crop: three people at a good size and no wasted data.
photo("team.jpg", "team-phone", [480, 640, 800], { left: 624, top: 0, width: 800, height: 876 }, 42);
photo("market-outreach.jpg", "market", [480, 800, 1200]);
photo("world-diabetes-day-2026.jpg", "diabetes-day", [480, 800, 1030]);
photo("hemophilia-awareness.jpg", "hemophilia", [480, 735]);

const logo = (file, name, w) => {
  jobs.push(sharp(`${src}/logo/${file}`).resize({ width: w }).webp({ quality: 90 }).toFile(`public/img/${name}.webp`));
};
logo("pal-mark.png", "mark", 138);
logo("pal-logo-full.png", "logo", 480);

const icon = (size, out, pad) =>
  sharp(`${src}/logo/pal-mark.png`)
    .resize({ width: size - pad * 2, height: size - pad * 2, fit: "contain", background: "#fff" })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: "#fff" })
    .png()
    .toFile(out);
jobs.push(icon(192, "app/icon.png", 10), icon(180, "app/apple-icon.png", 16));

await Promise.all(jobs);
