const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const leadersPage = fs.readFileSync(path.join(root, 'meet-the-leaders.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css', 'style.css'), 'utf8');

const officersSection = leadersPage.match(/<section[^>]+id="leaders-officers"[\s\S]*?<\/section>/);
assert.ok(officersSection, 'officers section should exist');
assert.strictEqual(
  (officersSection[0].match(/<article class="[^"]*\bleader-card\b[^"]*"/g) || []).length,
  5,
  'officers section should render five leader cards'
);

const officerNames = Array.from(officersSection[0].matchAll(/alt="([^"]+)"/g)).map((match) => match[1]);
assert.deepStrictEqual(
  officerNames,
  ['Aria', 'McMuffin', 'Luna', 'Beastie', 'Tackleboxed'],
  'officers should render in the requested row order'
);
assert.match(
  officersSection[0],
  /<article class="leader-card leader-card-center reveal">[\s\S]*alt="Luna"/,
  'Luna should be marked as the centered officer row'
);

const officerGridRule = css.match(/\.leaders-grid-officers\s*\{([\s\S]*?)\}/);
assert.ok(officerGridRule, 'officer grid rule should exist');
assert.match(
  officerGridRule[1],
  /grid-template-columns:\s*repeat\(2,\s*minmax\(260px,\s*360px\)\);/,
  'officer grid should define two bounded card columns'
);
assert.match(
  officerGridRule[1],
  /justify-content:\s*center;/,
  'officer grid should center the two-column officer rows'
);

const centerCardRule = css.match(/\.leaders-grid-officers\s+\.leader-card-center\s*\{([\s\S]*?)\}/);
assert.ok(centerCardRule, 'centered officer card rule should exist');
assert.match(
  centerCardRule[1],
  /grid-column:\s*1\s*\/\s*-1;/,
  'centered officer card should span both columns'
);
assert.match(
  centerCardRule[1],
  /justify-self:\s*center;/,
  'centered officer card should align to the center of its row'
);

console.log('meet-the-leaders officer layout checks passed');
