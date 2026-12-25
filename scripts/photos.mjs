// Prepares photos for a post: npm run photos -- <from folder> <post folder/gallery>
// Shrinks to 2400 px, converts HEIC to JPEG and drops metadata, including the
// GPS position phones store in every photo. The originals are not touched.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const [from, to] = process.argv.slice(2);
if (!from || !to) {
  console.error('用法：npm run photos -- <照片所在文件夹> <src/content/blog/文章/图集名>');
  process.exit(1);
}

const photos = readdirSync(from).filter((name) => /\.(heic|heif|jpe?g|png|webp|avif|tiff?)$/i.test(name));
if (photos.length === 0) {
  console.error(`${from} 里没有找到照片`);
  process.exit(1);
}

mkdirSync(to, { recursive: true });
const temp = mkdtempSync(join(tmpdir(), 'photos-'));
try {
  for (const name of photos) {
    const target = join(to, `${parse(name).name}.jpg`);
    if (existsSync(target)) {
      console.log(`跳过 ${name}：${target} 已存在`);
      continue;
    }
    let source = join(from, name);
    if (/\.hei[cf]$/i.test(name)) {
      // sharp cannot read HEIC; macOS can.
      const converted = join(temp, `${parse(name).name}.jpg`);
      execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '95', source, '--out', converted], { stdio: 'ignore' });
      source = converted;
    }
    await sharp(source)
      .rotate()
      .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(target);
    console.log(`${name} → ${target}`);
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
