import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARTIFACT_DIR =
  "C:/Users/relad/.gemini/antigravity/brain/87db2ebe-50ab-4604-a381-a891665fa142";
const OUT_DIR = path.resolve("public/images");

fs.mkdirSync(OUT_DIR, { recursive: true });

const mapping = [
  {
    src: "hero_kitchen_sink_1798461574249.jpg",
    out: "hero-kitchen-sink.webp",
    width: 1600,
    height: 900,
    quality: 82,
  },
  {
    src: "hero_bathroom_fittings_1798461591789.jpg",
    out: "hero-bathroom-fittings.webp",
    width: 1600,
    height: 900,
    quality: 82,
  },
  {
    src: "hero_pipe_repair_1798461582574.jpg",
    out: "hero-pipe-repair.webp",
    width: 1600,
    height: 900,
    quality: 82,
  },
  {
    src: "about_technician_1798461575247.jpg",
    out: "about-technician.webp",
    width: 1000,
    height: 750,
    quality: 82,
  },
  {
    src: "service_pipe_leakage_1798461579843.jpg",
    out: "service-pipe-leakage.webp",
    width: 960,
    height: 720,
    quality: 82,
  },
  {
    src: "service_drain_cleaning_1798461573843.jpg",
    out: "service-drain-cleaning.webp",
    width: 960,
    height: 720,
    quality: 82,
  },
  {
    src: "service_bathroom_plumbing_1798461621842.jpg",
    out: "service-bathroom-plumbing.webp",
    width: 960,
    height: 720,
    quality: 82,
  },
  {
    src: "service_kitchen_plumbing_1798461617854.jpg",
    out: "service-kitchen-plumbing.webp",
    width: 960,
    height: 720,
    quality: 82,
  },
  {
    src: "service_tap_faucet_1798461620926.jpg",
    out: "service-tap-faucet.webp",
    width: 960,
    height: 720,
    quality: 82,
  },
  {
    src: "service_toilet_repair_1798461626570.jpg",
    out: "service-toilet-repair.webp",
    width: 960,
    height: 720,
    quality: 82,
  },
  {
    src: "service_water_pump_1798461620277.jpg",
    out: "service-water-pump.webp",
    width: 960,
    height: 720,
    quality: 82,
  },
  {
    src: "service_pipeline_installation_1798461618405.jpg",
    out: "service-pipeline-installation.webp",
    width: 960,
    height: 720,
    quality: 82,
  },
  // Distinct close-up crops for the 2 images blocked by image-generation quota:
  {
    src: "service_pipeline_installation_1798461618405.jpg",
    out: "service-water-tank.webp",
    width: 960,
    height: 720,
    quality: 82,
    position: "right top",
    zoomCrop: { left: 0.25, top: 0.08, width: 0.68, height: 0.68 },
  },
  {
    src: "hero_kitchen_sink_1798461574249.jpg",
    out: "service-general-maintenance.webp",
    width: 960,
    height: 720,
    quality: 82,
    zoomCrop: { left: 0.38, top: 0.24, width: 0.34, height: 0.48 },
  },
];

for (const item of mapping) {
  const inputPath = path.join(ARTIFACT_DIR, item.src);
  const outputPath = path.join(OUT_DIR, item.out);

  if (!fs.existsSync(inputPath)) {
    throw new Error(`Missing source image: ${inputPath}`);
  }

  const meta = await sharp(inputPath).metadata();
  let pipeline = sharp(inputPath);

  if (item.zoomCrop && meta.width && meta.height) {
    pipeline = pipeline.extract({
      left: Math.round(meta.width * item.zoomCrop.left),
      top: Math.round(meta.height * item.zoomCrop.top),
      width: Math.round(meta.width * item.zoomCrop.width),
      height: Math.round(meta.height * item.zoomCrop.height),
    });
  }

  await pipeline
    .resize(item.width, item.height, { fit: "cover", position: "center" })
    .webp({ quality: item.quality, effort: 5 })
    .toFile(outputPath);

  const stat = fs.statSync(outputPath);
  console.log(`Generated ${item.out} (${Math.round(stat.size / 1024)} KB)`);
}
