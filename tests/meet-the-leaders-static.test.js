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
assert.match(
  page,
  /<a class="leader-image-link" href="leaders\/luna\.html" aria-label="View Luna's leader profile">\s*<img class="leader-placeholder-image" src="images\/Leaderpics\/Selfie\/Luna\.jpg" alt="Luna">\s*<\/a>/,
  "Luna's leader image should link to Luna's profile page"
);

const leaderArmoryLinks = [
  {
    name: 'Xana',
    image: 'images/Leaderpics/Character/Xana.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/uther/Bledana',
    profilePage: 'leaders/xana.html',
  },
  {
    name: 'Aria',
    image: 'images/Leaderpics/Character/Aria.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/wyrmrest-accord/Ariath',
    profilePage: 'leaders/aria.html',
  },
  {
    name: 'McMuffin',
    image: 'images/Leaderpics/Character/McMuffin.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/borean-tundra/Mcmuffin',
    profilePage: 'leaders/mcmuffin.html',
  },
  {
    name: 'Vannitte',
    image: 'images/Leaderpics/Character/Vannitte.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/wyrmrest-accord/Vannitte',
    profilePage: 'leaders/vannitte.html',
  },
  {
    name: 'Tackleboxed',
    image: 'images/Leaderpics/Character/Tackle.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/doomhammer/Tacklesponge',
    profilePage: 'leaders/tackleboxed.html',
  },
  {
    name: 'Malithen',
    image: 'images/Leaderpics/Character/Malithen.jpg',
    href: 'https://worldofwarcraft.blizzard.com/en-us/character/us/wyrmrest-accord/Mal%C3%ADthen',
    profilePage: 'leaders/malithen.html',
  },
  {
    name: 'Beastie',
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
}

assert.doesNotMatch(page, /alt="Vandal"/, "Vandal's image slot should be removed");
assert.doesNotMatch(page, />\s*Vandal\s*</, "Vandal's name should be removed from the leaders page");
assert.doesNotMatch(page, /leaders\/vandal\.html/, "Vandal's future profile marker should be removed");

const expectedCounts = {
  'guild-master': 1,
  officers: 4,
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
