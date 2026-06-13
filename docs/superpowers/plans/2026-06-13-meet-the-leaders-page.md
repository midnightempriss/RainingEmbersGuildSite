# Meet the Leaders Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the approved role-section `Meet the Leaders` page and place it between `Guild Info` and `Roster` in the site navigation.

**Architecture:** This static site repeats shared navigation and footer markup in each top-level HTML file, so the new link must be added to every page. The new page will reuse the existing hero, content section, footer, ember canvas, and reveal animation patterns, with scoped CSS for leadership cards.

**Tech Stack:** Static HTML, CSS, JavaScript, local image assets, Node.js static validation script.

---

### Task 1: Static Regression Test

**Files:**
- Create: `tests/meet-the-leaders-static.test.js`

- [ ] **Step 1: Write the failing test**

Create a Node.js test script that checks:

```js
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const htmlFiles = fs.readdirSync(root).filter((file) => file.endsWith('.html'));
const leadersPage = path.join(root, 'meet-the-leaders.html');

assert.ok(fs.existsSync(leadersPage), 'meet-the-leaders.html should exist');
assert.ok(fs.existsSync(path.join(root, 'images', 'meet-the-leaders-hero.png')), 'hero image asset should exist');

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
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```powershell
node tests\meet-the-leaders-static.test.js
```

Expected: `AssertionError: meet-the-leaders.html should exist`.

### Task 2: Page, Links, And Styling

**Files:**
- Create: `meet-the-leaders.html`
- Create: `images/meet-the-leaders-hero.png`
- Modify: `css/style.css`
- Modify: every top-level `*.html` file

- [ ] **Step 1: Copy the supplied hero image**

Copy:

```powershell
Copy-Item -LiteralPath 'C:\Users\midni\Downloads\BE03191E-06C6-431F-A9A9-705D2CE8EED9.png' -Destination 'images\meet-the-leaders-hero.png'
```

- [ ] **Step 2: Add navigation and footer links**

Insert this list item between `Guild Info` and `Roster` in each `.nav-links` and `.footer-links` list:

```html
<li><a href="meet-the-leaders.html" id="nav-meet-the-leaders">Meet the Leaders</a></li>
```

In footer lists, omit the `id`:

```html
<li><a href="meet-the-leaders.html">Meet the Leaders</a></li>
```

- [ ] **Step 3: Create the page**

Use the current page shell with:

```html
<title>Raining Embers | Meet the Leaders</title>
```

Hero image:

```html
<img src="images/meet-the-leaders-hero.png" alt="Raining Embers leaders gathered in the guild hall">
```

Leader sections:

```html
<section class="leaders-role-section" id="leaders-guild-master">...</section>
<section class="leaders-role-section" id="leaders-officers">...</section>
<section class="leaders-role-section" id="leaders-social-manager">...</section>
<section class="leaders-role-section" id="leaders-ambassadors">...</section>
```

Each placeholder image slot uses:

```html
<article class="leader-card reveal">
  <img class="leader-placeholder-image" src="images/guild-logo.png" alt="Guild Master portrait placeholder">
  <div class="leader-card-body">
    <h3>Guild Master</h3>
    <p>Leader portrait coming soon.</p>
  </div>
</article>
```

- [ ] **Step 4: Add scoped CSS**

Append `.leaders-*` styles that define section spacing, responsive grids, image aspect ratios, card surfaces, and placeholder image treatment using existing CSS variables.

- [ ] **Step 5: Run test to verify it passes**

Run:

```powershell
node tests\meet-the-leaders-static.test.js
```

Expected: `meet-the-leaders static checks passed`.

### Task 3: Browser Verification

**Files:**
- Inspect rendered `meet-the-leaders.html`

- [ ] **Step 1: Start a local static server**

Run:

```powershell
python -m http.server 8080
```

- [ ] **Step 2: Open the page in the in-app browser**

Open:

```text
http://localhost:8080/meet-the-leaders.html
```

- [ ] **Step 3: Verify desktop and mobile**

Check:

- Hero image renders and is not blank.
- New nav link appears between `Guild Info` and `Roster`.
- The active nav state is on `Meet the Leaders`.
- Sections show 1, 5, 1, and 2 slots.
- Text does not overlap at desktop or mobile widths.

### Task 4: Final Verification

**Files:**
- Inspect full diff

- [ ] **Step 1: Run static test**

Run:

```powershell
node tests\meet-the-leaders-static.test.js
```

- [ ] **Step 2: Check Git status and diff**

Run:

```powershell
git status --short
git diff --stat
```

- [ ] **Step 3: Commit implementation**

Run:

```powershell
git add meet-the-leaders.html css/style.css images/meet-the-leaders-hero.png tests/meet-the-leaders-static.test.js *.html docs/superpowers/plans/2026-06-13-meet-the-leaders-page.md
git commit -m "feat: add meet the leaders page"
```
