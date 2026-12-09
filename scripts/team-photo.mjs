// Converts a team photo to the format the leadership cards use: 800 × 1000 WebP (4:5), cropped from the top so the
// face stays in frame, saved to public/assets/team/<slug>.webp.
//
//   node scripts/team-photo.mjs <input image> <slug>
//   node scripts/team-photo.mjs public/images/team/ilyass-ajdaini.jpg ilyass-ajdaini
//
// Then set the person's entry in `leaderPhotos` (app/components/site/ui.ts) to "/assets/team/<slug>.webp".
// Uses sharp, which Next.js already installs.
import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";

const [input, slug] = process.argv.slice(2);
if (!input || !slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error("Usage: node scripts/team-photo.mjs <input image> <slug, e.g. ilyass-ajdaini>");
  process.exit(1);
}

const outDir = path.join("public", "assets", "team");
const output = path.join(outDir, `${slug}.webp`);
await mkdir(outDir, { recursive: true });

await sharp(input)
  .rotate() // honour the camera's EXIF orientation
  .resize(800, 1000, { fit: "cover", position: "north" })
  .webp({ quality: 80, effort: 6 })
  .toFile(output);

const { size } = await stat(output);
console.log(`Wrote ${output} (${Math.round(size / 1024)} KB). Set leaderPhotos in app/components/site/ui.ts to "/${output.split(path.sep).slice(1).join("/")}".`);
