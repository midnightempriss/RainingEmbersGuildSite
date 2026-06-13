const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const htmlFiles = fs.readdirSync(root).filter((file) => file.endsWith('.html'));
const leadersPage = path.join(root, 'meet-the-leaders.html');

assert.ok(fs.existsSync(leadersPage), 'meet-the-leaders.html should exist');
assert.ok(
  fs.existsSync(path.join(root, 'images', 'meet-the-leaders-hero.png')),
  'hero image asset should exist'
);

for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const guildInfoIndex = html.indexOf('href="guild-info.html"');
  const leadersIndex = html.indexOf('href="meet-the-leaders.html"');
  const rosterIndex = html.indexOf('href="roster.html"');

  assert.ok(leadersIndex > guildInfoIndex, `${file} should place Meet the Leaders after Guild Info`);
  assert.ok(leadersIndex < rosterIndex, `${file} should place Meet the Leaders before Roster`);
}

const page = fs.readFileSync(leadersPage, 'utf8');
assert.match(page, /<h1>Meet the Leaders<\/h1>/, 'page should have the correct title');
assert.match(page, /class="active" id="nav-meet-the-leaders"/, 'leaders nav link should be active on the page');
assert.match(page, /src="images\/meet-the-leaders-hero\.png"/, 'page should use the supplied hero image');

const expectedCounts = {
  'guild-master': 1,
  officers: 5,
  'social-manager': 1,
  ambassadors: 2,
};

for (const [section, count] of Object.entries(expectedCounts)) {
  const pattern = new RegExp(`<section[^>]+id="leaders-${section}"[\\s\\S]*?<\\/section>`);
  const match = page.match(pattern);
  assert.ok(match, `${section} section should exist`);
  const cards = match[0].match(/class="leader-card reveal"/g) || [];
  assert.strictEqual(cards.length, count, `${section} should have ${count} leader image slot(s)`);
}

console.log('meet-the-leaders static checks passed');
