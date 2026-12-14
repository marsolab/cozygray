import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { unzipSync, strFromU8 } from 'fflate';
import { platforms, buildTheme, themePackage, palettes } from '../src/theme.ts';
import { agentInstallPrompt, platformSlug, themeFilePath } from '../src/lib/agent-install.ts';

// Validate the built artifacts that crawlers and installation agents actually receive.
const html = await readFile('dist/index.html', 'utf8');
assert.match(html, /<img[^>]+src="\/screenshots\/zed-hero.webp"/);
const hero = await sharp('dist/screenshots/zed-hero.webp').metadata();
assert.equal(hero.width, 3024);
assert.equal(hero.height, 1658);
assert.match(html, /id="screenshots"/);
for (const app of ['zed', 'rex', 'ghostty']) {
  const capture = await sharp(`dist/screenshots/${app}.webp`).metadata();
  assert.equal(capture.format, 'webp');
  assert.ok(capture.width >= 1200);
  assert.ok(Math.abs(capture.width / capture.height - 41 / 24) < 0.01);
}
const site = 'https://cozygray.marsolab.com';
assert.match(html, /<h1[^>]*>A softer shade/);
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
assert.match(html, /<link rel="canonical" href="https:\/\/cozygray.marsolab.com\/"/);
for (const property of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt']) {
  assert.match(html, new RegExp(`<meta property="${property}" content="[^"]+"`));
}
assert.match(html, /name="twitter:card" content="summary_large_image"/);
const structured = JSON.parse(
  html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
);
assert.equal(structured['@graph'].find((item) => item['@type'] === 'WebPage').url, `${site}/`);
const image = await sharp('dist/og/cozy-gray.jpg').metadata();
assert.equal(image.width, 1200);
assert.equal(image.height, 630);
assert.match(
  await readFile('dist/robots.txt', 'utf8'),
  /Sitemap: https:\/\/cozygray.marsolab.com\/sitemap.xml/,
);
assert.match(
  await readFile('dist/sitemap.xml', 'utf8'),
  /<loc>https:\/\/cozygray.marsolab.com\/<\/loc>/,
);

for (const platform of platforms) {
  const guide = await readFile(`dist/install/${platformSlug(platform)}.md`, 'utf8');
  for (const mode of ['light', 'dark']) {
    const path = themeFilePath(platform, mode);
    const content = await readFile(`dist${path}`, 'utf8');
    assert.equal(content, buildTheme(platform.format || 'palette', mode).content);
  }
  const { filename, path, files } = themePackage(platform.format);
  const bytes = await readFile('dist' + path);
  if (filename.endsWith('.zip')) {
    const archive = unzipSync(new Uint8Array(bytes));
    for (const mode of ['light', 'dark']) {
      const file = buildTheme(platform.format, mode);
      assert.equal(strFromU8(archive[file.filename]), file.content);
    }
    if (platform.format === 'vscode') {
      const manifest = JSON.parse(strFromU8(archive['package.json']));
      assert.deepEqual(
        manifest.contributes.themes.map((t) => t.uiTheme),
        ['vs', 'vs-dark'],
      );
      for (const item of manifest.contributes.themes) assert.ok(archive[item.path.slice(2)]);
    }
  } else {
    const content = bytes.toString();
    assert.equal(content, files[0].content);
    if (platform.format === 'zed' || platform.format === 'gitcomet') {
      assert.deepEqual(
        JSON.parse(content).themes,
        ['light', 'dark'].map(
          (mode) => JSON.parse(buildTheme(platform.format, mode).content).themes[0],
        ),
      );
      if (platform.format === 'zed')
        assert.equal(content, await readFile('extensions/zed/themes/cozy-gray.json', 'utf8'));
    } else {
      for (const p of Object.values(palettes)) assert.ok(content.includes(p.background));
    }
  }
  const prompt = agentInstallPrompt(platform);
  for (const text of [guide, prompt]) {
    assert.ok(text.includes(site + path));
    assert.ok(text.includes(platform.name));
    assert.ok(text.includes('Light & Dark'));
  }
  if (platform.format) {
    assert.match(prompt, /Install both Cozy Gray Light and Cozy Gray Dark/);
    assert.match(prompt, /Back up existing configuration/);
    assert.match(prompt, /If you cannot access my machine/);
  } else assert.match(prompt, /Do not treat the palette JSON as an installable theme/);
}
console.log(
  `Site checks passed: SEO, 1200×630 OG image, and light/dark agent resources for ${platforms.length} tools.`,
);
