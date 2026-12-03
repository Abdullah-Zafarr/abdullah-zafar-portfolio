import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const targets = [
  // Hero & page backgrounds (keep full resolution, high quality WebP)
  { src: 'assets/images/projects/voice-hero.png', out: 'assets/images/projects/voice-hero.webp', quality: 88, preset: 'picture' },
  { src: 'assets/images/projects/background-image-for-projects.png', out: 'assets/images/projects/background-image-for-projects.webp', quality: 88, preset: 'picture' },
  { src: 'assets/images/projects/background image for experience.png', out: 'assets/images/projects/background-image-for-experience.webp', quality: 88, preset: 'picture' },
  { src: 'assets/images/projects/background image for blogs.png', out: 'assets/images/projects/background-image-for-blogs.webp', quality: 88, preset: 'picture' },

  // Project UI cards (crisp UI text: quality 90, lossless-like sharpness)
  { src: 'assets/images/projects/voice-ui.png', out: 'assets/images/projects/voice-ui.webp', quality: 90, preset: 'drawing' },
  { src: 'assets/images/projects/clinical.png', out: 'assets/images/projects/clinical.webp', quality: 90, preset: 'drawing' },
  { src: 'assets/images/projects/analyst.png', out: 'assets/images/projects/analyst.webp', quality: 90, preset: 'drawing' },
  { src: 'assets/images/projects/design-archive.png', out: 'assets/images/projects/design-archive.webp', quality: 90, preset: 'picture' },
  { src: 'assets/images/projects/collabboard.png', out: 'assets/images/projects/collabboard.webp', quality: 90, preset: 'drawing' },
  { src: 'assets/images/projects/rag.png', out: 'assets/images/projects/rag.webp', quality: 90, preset: 'drawing' },
  { src: 'assets/images/projects/multimodal.png', out: 'assets/images/projects/multimodal.webp', quality: 90, preset: 'drawing' },
  { src: 'assets/images/projects/memory.png', out: 'assets/images/projects/memory.webp', quality: 90, preset: 'drawing' },

  // Profile memes & portrait
  { src: 'assets/images/profile/recruiter-meme.png', out: 'assets/images/profile/recruiter-meme.webp', quality: 88, preset: 'photo' },
  { src: 'assets/images/profile/client-meme.png', out: 'assets/images/profile/client-meme.webp', quality: 88, preset: 'photo' },
  { src: 'assets/images/profile/developer-meme.png', out: 'assets/images/profile/developer-meme.webp', quality: 88, preset: 'photo' },
  { src: 'assets/images/profile/explorer-meme.png', out: 'assets/images/profile/explorer-meme.webp', quality: 88, preset: 'photo' },
  { src: 'assets/images/profile/abdullah-zafar.jfif', out: 'assets/images/profile/abdullah-zafar.webp', quality: 88, preset: 'photo' },

  // Certificates (high-res crisp text)
  { src: 'assets/images/certificates/spiral-lab-cert.png', out: 'assets/images/certificates/spiral-lab-cert.webp', quality: 90, preset: 'text' },
  { src: 'assets/images/certificates/bricklix-cert.jpg', out: 'assets/images/certificates/bricklix-cert.webp', quality: 90, preset: 'text' },
  { src: 'assets/images/certificates/niit-letter.png', out: 'assets/images/certificates/niit-letter.webp', quality: 90, preset: 'text' },

  // Logo icon (keep alpha sharp)
  { src: 'assets/icons/logo.PNG', out: 'assets/icons/logo.webp', quality: 92, preset: 'icon' }
];

let totalBefore = 0;
let totalAfter = 0;

for (const t of targets) {
  const before = fs.statSync(t.src).size;
  execFileSync('ffmpeg', [
    '-y',
    '-v', 'error',
    '-i', t.src,
    '-c:v', 'libwebp',
    '-quality', String(t.quality),
    '-preset', t.preset,
    t.out
  ], { stdio: 'inherit' });
  const after = fs.statSync(t.out).size;
  totalBefore += before;
  totalAfter += after;
  const pct = (((before - after) / before) * 100).toFixed(1);
  console.log(`${path.basename(t.src).padEnd(36)} ${(before / 1024).toFixed(1).padStart(7)} KB -> ${(after / 1024).toFixed(1).padStart(6)} KB (-${pct}%)`);
}

console.log(`\nTotal: ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(totalAfter / 1024 / 1024).toFixed(2)} MB (-${(((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1)}%)`);
