const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const removedPageLinks = ['bluesky-feed.html', 'social-feeds.html'];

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

for (const page of removedPageLinks) {
  assert.ok(!fs.existsSync(path.join(root, page)), `${page} should be removed from the site`);
}

const htmlFiles = collectHtmlFiles(root);
assert.ok(htmlFiles.length > 0, 'site should still contain HTML pages');

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relativeFile = path.relative(root, file);

  for (const page of removedPageLinks) {
    assert.doesNotMatch(
      html,
      new RegExp(`href=["'](?:\\.\\./)?${page}`),
      `${relativeFile} should not link to ${page}`
    );
  }
}

const homePage = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.match(
  homePage,
  /href="https:\/\/bsky\.app\/profile\/rainingembersguild\.bsky\.social"/,
  'direct Bluesky social button link should remain'
);

console.log('feed page removal static checks passed');
