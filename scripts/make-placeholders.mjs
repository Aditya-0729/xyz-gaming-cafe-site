// Generates branded placeholder images for any missing files in public/images.
// Existing images are skipped — real photos are never overwritten.
// Run with:  node scripts/make-placeholders.mjs

import sharp from "sharp";
import { existsSync, mkdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";

/** [path inside public/images, width, height] */
const images = [
  ["hero/hero-1.jpg", 2400, 1350],
  ["hero/hero-2.jpg", 2400, 1350],
  ["hero/hero-3.jpg", 2400, 1350],
  ["hero/hero-4.jpg", 2400, 1350],
  ["hero/hero-5.jpg", 2400, 1350],
  ["home/experience.jpg", 1200, 1500],
  ["about/story.jpg", 1600, 1200],

  ["arena/standard-pc.jpg", 1600, 1200],
  ["arena/premium-pc.jpg", 1600, 1200],
  ["arena/vip-stations.jpg", 1600, 1200],
  ["arena/playstation-5.jpg", 1600, 1200],
  ["arena/racing-simulators.jpg", 1600, 1200],
  ["arena/multiplayer-arena.jpg", 1600, 1200],

  ["tournaments/valorant-winter-cup.jpg", 1600, 1000],
  ["tournaments/cs2-clutch-masters.jpg", 1600, 1000],
  ["tournaments/pubg-squad-showdown.jpg", 1600, 1000],
  ["tournaments/fc-26-weekend-league.jpg", 1600, 1000],
  ["tournaments/forza-time-attack.jpg", 1600, 1000],

  ["gallery/01-main-floor.jpg", 1600, 1200],
  ["gallery/02-premium-station.jpg", 1600, 1200],
  ["gallery/03-ps5-lounge.jpg", 1600, 1200],
  ["gallery/04-racing-sim.jpg", 1200, 1600],
  ["gallery/05-tournament.jpg", 1600, 1200],
  ["gallery/06-cafe-bar.jpg", 1600, 1200],

  ["games/valorant.jpg", 900, 1200],
  ["games/counter-strike-2.jpg", 900, 1200],
  ["games/gta-v.jpg", 900, 1200],
  ["games/fortnite.jpg", 900, 1200],
  ["games/pubg.jpg", 900, 1200],
  ["games/call-of-duty-warzone.jpg", 900, 1200],
  ["games/forza-horizon-5.jpg", 900, 1200],
  ["games/ea-sports-fc-26.jpg", 900, 1200],
  ["games/apex-legends.jpg", 900, 1200],
  ["games/gran-turismo-7.jpg", 900, 1200],
  ["games/rocket-league.jpg", 900, 1200],
  ["games/assassin's creed.jpg", 900, 1200]
  ["games/elden-ring.jpg", 900, 1200],
];

function makeSvg(width, height, label, section) {
  const titleSize = Math.round(Math.min(width, height) / 14);
  const tagSize = Math.round(titleSize / 2.6);
  return `
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1C2030"/>
      <stop offset="100%" stop-color="#0B0D12"/>
    </linearGradient>
    <radialGradient id="glow" cx="70%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#A78BFA" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#A78BFA" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  <text x="50%" y="48%" text-anchor="middle" font-family="Arial, Helvetica, sans-serif"
        font-size="${titleSize}" font-weight="700" fill="#F5F5F7" letter-spacing="2">${label}</text>
  <text x="50%" y="${48 + 9}%" text-anchor="middle" font-family="Courier New, monospace"
        font-size="${tagSize}" fill="#A78BFA" letter-spacing="6">// ${section} · PLACEHOLDER</text>
</svg>`;
}

let created = 0;
let skipped = 0;

for (const [relativePath, width, height] of images) {
  const outputPath = join("public", "images", relativePath);

  if (existsSync(outputPath)) {
    skipped++;
    continue;
  }

  mkdirSync(dirname(outputPath), { recursive: true });

  const label = basename(relativePath, ".jpg")
    .replace(/^\d+-/, "")
    .replace(/-/g, " ")
    .toUpperCase();
  const section = dirname(relativePath).toUpperCase();

  await sharp(Buffer.from(makeSvg(width, height, label, section)))
    .jpeg({ quality: 82 })
    .toFile(outputPath);

  console.log(`  created  ${relativePath}`);
  created++;
}

console.log(`\nDone — ${created} placeholder(s) created, ${skipped} existing image(s) kept.`);