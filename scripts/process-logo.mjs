import path from "node:path";
import sharp from "sharp";

const INPUT =
  "C:/Users/relad/.gemini/antigravity/brain/87db2ebe-50ab-4604-a381-a891665fa142/.user_uploaded/media_1798462047336_05417f1f.png";
const OUT_DIR = path.resolve("public/images");

// Inspect corner pixel to see if background is transparent or white
const { data: rawData, info } = await sharp(INPUT)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const corner = [rawData[0], rawData[1], rawData[2], rawData[3]];
console.log("Corner pixel RGBA:", corner, "Size:", info.width, "x", info.height);

// Convert near-white background pixels to transparent (only if corner is opaque white)
const isOpaqueWhiteBg = corner[3] > 200 && corner[0] > 240 && corner[1] > 240 && corner[2] > 240;

const cleanRgba = Buffer.from(rawData);
if (isOpaqueWhiteBg) {
  console.log("Removing solid white background...");
  for (let i = 0; i < cleanRgba.length; i += 4) {
    const r = cleanRgba[i];
    const g = cleanRgba[i + 1];
    const b = cleanRgba[i + 2];
    const min = Math.min(r, g, b);
    const max = Math.max(r, g, b);
    // Smooth feathering for anti-aliased white edges
    if (min > 242 && max - min < 15) {
      cleanRgba[i + 3] = 0;
    } else if (min > 210 && max - min < 22) {
      const alphaFactor = Math.max(0, Math.min(1, (242 - min) / 32));
      cleanRgba[i + 3] = Math.round(cleanRgba[i + 3] * alphaFactor);
    }
  }
}

// 1. Save trimmed dark-navy logo (for light header backgrounds)
const trimmedDarkBuffer = await sharp(cleanRgba, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .trim({ threshold: 10 })
  .png()
  .toBuffer();

const trimmedMeta = await sharp(trimmedDarkBuffer).metadata();
console.log("Trimmed logo size:", trimmedMeta.width, "x", trimmedMeta.height);

await sharp(trimmedDarkBuffer)
  .resize({ width: 840, withoutEnlargement: true })
  .webp({ quality: 92, alphaQuality: 100, lossless: false })
  .toFile(path.join(OUT_DIR, "logo.webp"));

// 2. Build light-variant logo (swap dark navy pixels -> crisp white, brighten blue slightly for footer contrast)
const { data: trimRgba, info: tInfo } = await sharp(trimmedDarkBuffer)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const lightRgba = Buffer.from(trimRgba);
for (let i = 0; i < lightRgba.length; i += 4) {
  const a = lightRgba[i + 3];
  if (a < 10) continue;
  const r = lightRgba[i];
  const g = lightRgba[i + 1];
  const b = lightRgba[i + 2];
  const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
  const blueDominance = b - r;

  // Dark navy mark/letters (low brightness & dark blue channel) -> crisp white
  // Vivid mid-blue pipe & "PLUMBING SERVICES" text -> softly brightened sky blue for dark footer contrast
  if (brightness < 62 && b < 105) {
    lightRgba[i] = 255;
    lightRgba[i + 1] = 255;
    lightRgba[i + 2] = 255;
  } else if (blueDominance >= 58 && b >= 105) {
    lightRgba[i] = Math.min(255, Math.round(r + 22));
    lightRgba[i + 1] = Math.min(255, Math.round(g + 58));
    lightRgba[i + 2] = Math.min(255, Math.round(b + 55));
  }
}

await sharp(lightRgba, {
  raw: { width: tInfo.width, height: tInfo.height, channels: 4 },
})
  .resize({ width: 840, withoutEnlargement: true })
  .webp({ quality: 92, alphaQuality: 100, lossless: false })
  .toFile(path.join(OUT_DIR, "logo-light.webp"));

// 3. Detect horizontal gap separating the left R icon from the wordmark "RAJESH"
let splitX = Math.round(tInfo.width * 0.28);
for (let x = Math.round(tInfo.width * 0.18); x < Math.round(tInfo.width * 0.36); x++) {
  let colHasInk = false;
  for (let y = 0; y < tInfo.height; y++) {
    const a = trimRgba[(y * tInfo.width + x) * 4 + 3];
    if (a > 25) {
      colHasInk = true;
      break;
    }
  }
  if (!colHasInk) {
    splitX = x;
    break;
  }
}
console.log("Detected icon/text split X:", splitX);

const markBuf = await sharp(trimmedDarkBuffer)
  .extract({ left: 0, top: 0, width: splitX, height: tInfo.height })
  .trim({ threshold: 10 })
  .toBuffer();

// Square favicon on crisp white rounded background for universal tab visibility
const markMeta = await sharp(markBuf).metadata();
const pad = Math.round(Math.max(markMeta.width, markMeta.height) * 0.14);
const innerSize = 128 - pad * 0.25;
const resizedMark = await sharp(markBuf)
  .resize({
    width: Math.round(98),
    height: Math.round(98),
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .toBuffer();

await sharp({
  create: {
    width: 128,
    height: 128,
    channels: 4,
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  },
})
  .composite([{ input: resizedMark, gravity: "center" }])
  .png()
  .toFile(path.resolve("src/app/icon.png"));

// Also save a clean square transparent mark preview for checking
await sharp(markBuf)
  .resize({ width: 256, height: 256, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .webp({ quality: 92 })
  .toFile(path.join(OUT_DIR, "logo-mark.webp"));

// Save a dark-background composite check image in scratch? Let's keep scratch out of public!
await sharp({
  create: {
    width: 880,
    height: 300,
    channels: 4,
    background: { r: 5, g: 29, b: 55, alpha: 1 },
  },
})
  .composite([
    {
      input: await sharp(path.join(OUT_DIR, "logo-light.webp")).resize({ width: 800 }).toBuffer(),
      gravity: "center",
    },
  ])
  .png()
  .toFile("C:/Users/relad/.gemini/antigravity/brain/87db2ebe-50ab-4604-a381-a891665fa142/scratch/logo-light-preview.png");

console.log("Logo assets generated successfully! (innerSize:", Math.round(innerSize), ")");
