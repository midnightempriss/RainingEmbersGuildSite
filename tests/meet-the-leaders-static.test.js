const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const htmlFiles = fs.readdirSync(root).filter((file) => file.endsWith('.html'));
const leadersPage = path.join(root, 'meet-the-leaders.html');
const lunaProfilePage = path.join(root, 'leaders', 'luna.html');

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;');
}

assert.ok(fs.existsSync(leadersPage), 'meet-the-leaders.html should exist');
assert.ok(fs.existsSync(lunaProfilePage), 'leaders/luna.html should exist');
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

const leaderArmoryLinks = [
  {
    name: 'Xana',
    title: 'Guild Master & Raid Leader',
    image: 'images/Leaderpics/Character/Xana.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/uther/Bledana',
    profilePage: 'leaders/xana.html',
  },
  {
    name: 'Aria',
    title: 'Human Resources Officer',
    image: 'images/Leaderpics/Character/Aria.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/wyrmrest-accord/Ariath',
    profilePage: 'leaders/aria.html',
  },
  {
    name: 'McMuffin',
    title: 'General Officer',
    image: 'images/Leaderpics/Character/McMuffin.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/borean-tundra/Mcmuffin',
    profilePage: 'leaders/mcmuffin.html',
  },
  {
    name: 'Luna',
    title: 'Social Manager & Trial Officer',
    image: 'images/Leaderpics/Character/Luna.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/stormrage/Lunafa%C3%A9',
    profilePage: 'leaders/luna.html',
  },
  {
    name: 'Tackleboxed',
    title: 'General Officer',
    image: 'images/Leaderpics/Character/Tackle.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/doomhammer/Tacklesponge',
    profilePage: 'leaders/tackleboxed.html',
  },
  {
    name: 'Malithen',
    title: 'Ambassador & Main Tank',
    image: 'images/Leaderpics/Character/Malithen.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/wyrmrest-accord/Mal%C3%ADthen',
    profilePage: 'leaders/malithen.html',
  },
  {
    name: 'Beastie',
    title: 'Trial Officer',
    image: 'images/Leaderpics/Character/Beastie.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/nazgrel/%C3%9Feastie',
    profilePage: 'leaders/beastie.html',
  },
];

for (const leader of leaderArmoryLinks) {
  const pattern = new RegExp(
    `<a class="leader-image-link leader-armory-link" href="${escapeRegExp(leader.href)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeRegExp(leader.name)}'s World of Warcraft Armory profile" data-profile-page="${escapeRegExp(leader.profilePage)}">\\s*` +
    `<img class="leader-placeholder-image" src="${escapeRegExp(leader.image)}" alt="${escapeRegExp(leader.name)}">\\s*` +
    `<\\/a>`
  );

  assert.match(page, pattern, `${leader.name}'s image should link to the correct Armory page`);

  const titlePattern = new RegExp(
    `<h2><strong>${escapeRegExp(leader.name)}(?:&nbsp;)?<\\/strong><\\/h2>\\s*` +
    `<p class="leader-card-title">${escapeRegExp(escapeHtml(leader.title))}<\\/p>`
  );

  assert.match(page, titlePattern, `${leader.name}'s card should show the correct leadership title`);
}

assert.doesNotMatch(page, /alt="Vandal"/, "Vandal's image slot should be removed");
assert.doesNotMatch(page, />\s*Vandal\s*</, "Vandal's name should be removed from the leaders page");
assert.doesNotMatch(page, /leaders\/vandal\.html/, "Vandal's future profile marker should be removed");
assert.doesNotMatch(page, /Vannitte|vannitte/, "Vannitte's name should be removed from the leaders page");
assert.doesNotMatch(page, /leaders\/vannitte\.html/, "Vannitte's future profile marker should be removed");

const expectedCounts = {
  'guild-master': 1,
  officers: 5,
  ambassadors: 1,
};

for (const [section, count] of Object.entries(expectedCounts)) {
  const pattern = new RegExp(`<section[^>]+id="leaders-${section}"[\\s\\S]*?<\\/section>`);
  const match = page.match(pattern);
  assert.ok(match, `${section} section should exist`);
  const cards = match[0].match(/<article class="[^"]*\bleader-card\b[^"]*"/g) || [];
  assert.strictEqual(cards.length, count, `${section} should have ${count} leader image slot(s)`);
}

assert.doesNotMatch(page, /id="leaders-social-manager"/, 'social manager section should be removed from the leaders page');

const lunaPage = fs.readFileSync(lunaProfilePage, 'utf8');
assert.match(lunaPage, /<title>Raining Embers \| Luna<\/title>/, 'Luna profile should have the correct title');
assert.match(lunaPage, /<h1>Luna<\/h1>/, 'Luna profile should have the correct heading');
assert.match(lunaPage, /src="\.\.\/images\/Leaderpics\/Selfie\/Luna\.jpg"/, "Luna profile should use Luna's photo");
assert.match(lunaPage, /class="leader-profile-about"/, 'Luna profile should include about-me content');
assert.match(
  lunaPage,
  /<a class="btn-ember leader-armory-button" href="[^"]+" target="_blank" rel="noopener noreferrer">View Armory<\/a>/,
  'Luna profile should include an armory button'
);
assert.doesNotMatch(
  lunaPage,
  /<li><a href="luna\.html"/,
  'Luna profile should not add itself to the nav bar'
);

console.log('meet-the-leaders static checks passed');
