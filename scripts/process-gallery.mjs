import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const UPLOAD_DIR =
  "C:/Users/relad/.gemini/antigravity/brain/87db2ebe-50ab-4604-a381-a891665fa142/.user_uploaded";
const IMG_OUT = path.resolve("public/images");
const VID_OUT = path.resolve("public/videos");

fs.mkdirSync(IMG_OUT, { recursive: true });
fs.mkdirSync(VID_OUT, { recursive: true });

const photos = [
  {
    src: "media_1798462604984_c2c99e52.jpg",
    out: "gallery-water-filtration.webp",
  },
  {
    src: "media_1798462605480_9ac64179.jpg",
    out: "gallery-undersink-drainage.webp",
  },
  {
    src: "media_1798462605691_8a6b455a.jpg",
    out: "gallery-kitchen-sink-install.webp",
  },
];

for (const item of photos) {
  const inPath = path.join(UPLOAD_DIR, item.src);
  const outPath = path.join(IMG_OUT, item.out);

  await sharp(inPath)
    .rotate() // respect EXIF orientation
    .resize({ width: 1280, withoutEnlargement: true })
    .webp({ quality: 84, effort: 5 })
    .toFile(outPath);

  const stat = fs.statSync(outPath);
  console.log(`Generated ${item.out} (${Math.round(stat.size / 1024)} KB)`);
}

const vidSrc = path.join(UPLOAD_DIR, "media_1798462605714_259d0049.mp4");
const vidOut = path.join(VID_OUT, "gallery-work-video.mp4");
fs.copyFileSync(vidSrc, vidOut);
const vStat = fs.statSync(vidOut);
console.log(
  `Copied gallery-work-video.mp4 (${(vStat.size / (1024 * 1024)).toFixed(2)} MB)`
);
