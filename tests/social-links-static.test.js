const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const twitchUrl = 'https://www.twitch.tv/rainingembersguild';
const youtubeUrl = 'https://www.youtube.com/channel/UCdnkn_n044hLzJLzHUadt3Q';

function collectHtmlFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (entry.name === '.git' || entry.name === 'docs') continue;
      files.push(...collectHtmlFiles(fullPath));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }

  return files;
}

function socialLinks(html, className) {
  const sectionPattern = new RegExp(`<div class="${className}"[^>]*>([\\s\\S]*?)<\\/div>`);
  const section = html.match(sectionPattern);
  assert.ok(section, `page should include ${className}`);

  return Array.from(section[1].matchAll(/<a\s+([^>]+)>/g)).map((match) => {
    const attributes = match[1];
    return {
      href: attributes.match(/href="([^"]+)"/)?.[1],
      label: attributes.match(/aria-label="([^"]+)"/)?.[1],
      target: attributes.match(/target="([^"]+)"/)?.[1],
      rel: attributes.match(/rel="([^"]+)"/)?.[1],
    };
  });
}

const htmlFiles = collectHtmlFiles(root);
assert.ok(htmlFiles.length > 0, 'site should contain HTML pages');

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relativeFile = path.relative(root, file);

  for (const className of ['nav-social', 'footer-social']) {
    const links = socialLinks(html, className);

    assert.ok(links.length >= 2, `${relativeFile} ${className} should include at least Twitch and YouTube`);
    assert.strictEqual(links[0].href, twitchUrl, `${relativeFile} ${className} should place Twitch first`);
    assert.strictEqual(links[0].label, 'Twitch', `${relativeFile} ${className} Twitch link should have an accessible label`);
    assert.strictEqual(links[0].target, '_blank', `${relativeFile} ${className} Twitch link should open in a new tab`);
    assert.strictEqual(links[0].rel, 'noopener noreferrer', `${relativeFile} ${className} Twitch link should use safe rel attributes`);
    assert.strictEqual(links[1].href, youtubeUrl, `${relativeFile} ${className} should place YouTube immediately after Twitch`);
  }
}

console.log('social links static checks passed');
